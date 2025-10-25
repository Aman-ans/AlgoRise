import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-muted', className)}
      {...props}
    />
  );
}

export function ShimmerSkeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <motion.div
      initial={{ backgroundPosition: '-200% 0' }}
      animate={{
        backgroundPosition: '200% 0',
        transition: {
          duration: 1.5,
          repeat: Infinity,
          ease: 'linear',
        },
      }}
      className={cn(
        'rounded-md bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:200%_100%]',
        className
      )}
      {...props}
    />
  );
}
