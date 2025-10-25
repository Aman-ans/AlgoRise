import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function DailyChallengeSkeleton() {
  return (
    <div className='space-y-3' role='status' aria-label='Loading daily challenge'>
      {[1, 2, 3].map(i => (
        <div key={i} className='rounded-md border p-3 space-y-3'>
          <div className='flex flex-wrap items-center gap-2'>
            <Skeleton className='h-5 w-32' />
            <Skeleton className='h-5 w-16' />
            <Skeleton className='h-5 w-20' />
            <Skeleton className='h-4 w-16 ml-auto' />
          </div>
          <div className='flex gap-2'>
            <Skeleton className='h-8 w-24' />
            <Skeleton className='h-8 w-24' />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TopicLadderSkeleton() {
  return (
    <div
      className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 min-w-[280px]'
      role='status'
      aria-label='Loading topic ladder'
    >
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
        <div key={i} className='rounded-md border p-3 bg-card space-y-2'>
          <div className='flex items-center justify-between'>
            <Skeleton className='h-5 w-24' />
            <Skeleton className='h-4 w-10' />
          </div>
          <Skeleton className='h-2 w-full' />
        </div>
      ))}
    </div>
  );
}

export function ProblemRecosSkeleton() {
  return (
    <div
      className='grid grid-cols-1 md:grid-cols-2 gap-3'
      role='status'
      aria-label='Loading problem recommendations'
    >
      {[1, 2, 3, 4, 5, 6].map(i => (
        <div key={i} className='rounded-md border p-3 space-y-3'>
          <div className='flex flex-wrap items-center gap-2'>
            <Skeleton className='h-5 w-40' />
            <Skeleton className='h-5 w-16' />
            <Skeleton className='h-5 w-20' />
            <Skeleton className='h-4 w-12 ml-auto' />
          </div>
          <div className='flex gap-2'>
            <Skeleton className='h-8 w-20' />
            <Skeleton className='h-8 w-24' />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SpeedrunSkeleton() {
  return (
    <div className='space-y-3' role='status' aria-label='Loading speedrun mode'>
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-2'>
        <div className='col-span-2 space-y-2'>
          <Skeleton className='h-4 w-32' />
          <div className='grid grid-cols-3 gap-2'>
            <Skeleton className='h-9 w-full' />
            <Skeleton className='h-9 w-full' />
            <Skeleton className='h-9 w-full' />
          </div>
        </div>
        <div className='space-y-2'>
          <Skeleton className='h-4 w-16' />
          <Skeleton className='h-9 w-full' />
        </div>
      </div>
      <div className='rounded-md border p-3 space-y-2'>
        <Skeleton className='h-4 w-16' />
        <Skeleton className='h-5 w-full' />
      </div>
      <Skeleton className='h-9 w-full' />
    </div>
  );
}

export function ContestsSkeleton() {
  return (
    <div className='space-y-3' role='status' aria-label='Loading upcoming contests'>
      {[1, 2, 3].map(i => (
        <div key={i} className='rounded-md border p-3 space-y-3'>
          <div className='flex flex-wrap items-center gap-2'>
            <Skeleton className='h-5 w-48' />
            <Skeleton className='h-5 w-16' />
            <Skeleton className='h-4 w-24 ml-auto' />
          </div>
          <Skeleton className='h-8 w-28' />
        </div>
      ))}
    </div>
  );
}
