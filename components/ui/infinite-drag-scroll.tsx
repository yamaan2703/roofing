'use client';

import { animate, cubicBezier, motion, useMotionValue, wrap } from 'motion/react';
import {
  createContext,
  memo,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { cva } from 'class-variance-authority';

import { cn } from '@/lib/utils';

type GridVariant = 'default' | 'masonry' | 'polaroid';

interface DraggableContainerProps {
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  variant?: GridVariant;
}

interface GridItemProps {
  children: ReactNode;
  className?: string;
}

interface GridBodyProps {
  children: ReactNode;
  className?: string;
}

const GridVariantContext = createContext<GridVariant | undefined>(undefined);

const rowVariants = {
  initial: { opacity: 0, scale: 0.3 },
  animate: () => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: Math.random() + 1.5,
      duration: 1.4,
      ease: cubicBezier(0.18, 0.71, 0.11, 1),
    },
  }),
};

export function DraggableContainer({
  className,
  containerClassName,
  children,
  variant,
}: DraggableContainerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const container = ref.current?.getBoundingClientRect();
    if (!container) {
      return;
    }

    const { width, height } = container;

    const xDrag = x.on('change', (latest) => {
      const wrappedX = wrap(-(width / 2), 0, latest);
      x.set(wrappedX);
    });

    const yDrag = y.on('change', (latest) => {
      const wrappedY = wrap(-(height / 2), 0, latest);
      y.set(wrappedY);
    });

    const handleWheelScroll = (event: WheelEvent) => {
      if (isDragging) {
        return;
      }

      animate(y, y.get() - event.deltaY * 2.7, {
        type: 'tween',
        duration: 1.2,
        ease: cubicBezier(0.18, 0.71, 0.11, 1),
      });
    };

    window.addEventListener('wheel', handleWheelScroll);

    return () => {
      xDrag();
      yDrag();
      window.removeEventListener('wheel', handleWheelScroll);
    };
  }, [isDragging, x, y]);

  return (
    <GridVariantContext.Provider value={variant}>
      <div className={cn('h-dvh overflow-hidden', containerClassName)}>
        <motion.div className="h-full overflow-hidden">
          <motion.div
            className={cn(
              'grid h-fit w-fit cursor-grab grid-cols-[repeat(2,1fr)] bg-[#141414] active:cursor-grabbing will-change-transform',
              className,
            )}
            drag
            dragMomentum
            dragTransition={{
              timeConstant: 200,
              power: 0.28,
              restDelta: 0,
              bounceStiffness: 0,
            }}
            onMouseDown={() => setIsDragging(true)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseUp={() => setIsDragging(false)}
            ref={ref}
            style={{ x, y }}
          >
            {children}
          </motion.div>
        </motion.div>
      </div>
    </GridVariantContext.Provider>
  );
}

export function GridItem({ children, className }: GridItemProps) {
  const variant = useContext(GridVariantContext);

  const gridItemStyles = cva('h-full w-full overflow-hidden hover:cursor-pointer will-change-transform', {
    variants: {
      variant: {
        default: 'rounded-sm',
        masonry: 'rounded-sm even:mt-[60%]',
        polaroid:
          'border-10 border-b-28 border-white shadow-xl transition-transform duration-300 ease-out odd:-rotate-2 even:mt-[60%] even:rotate-3 hover:rotate-0',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  return (
    <motion.div className={cn(gridItemStyles({ variant }), className)} variants={rowVariants} initial="initial" animate="animate">
      {children}
    </motion.div>
  );
}

export const GridBody = memo(function GridBody({ children, className }: GridBodyProps) {
  const variant = useContext(GridVariantContext);

  const gridBodyStyles = cva('grid h-fit w-fit grid-cols-[repeat(6,1fr)]', {
    variants: {
      variant: {
        default: 'gap-14 p-7 md:gap-28 md:p-14',
        masonry: 'gap-x-14 px-7 md:gap-x-28 md:px-14',
        polaroid: 'gap-x-14 px-7 md:gap-x-28 md:px-14',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  return (
    <>
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className={cn(gridBodyStyles({ variant }), className)}>
          {children}
        </div>
      ))}
    </>
  );
});
