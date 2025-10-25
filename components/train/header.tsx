'use client';

import useSWR from 'swr';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeIn, fadeInUp } from '@/lib/animation-config';
import { Skeleton } from '@/components/ui/skeleton';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export function TrainHeader() {
  const now = new Date();
  const greeting = useMemo(() => {
    const h = now.getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  }, [now]);

  const { data: profile, isLoading: profileLoading } = useSWR<
    { name?: string; full_name?: string } | { error: string }
  >('/api/profile', fetcher);
  const { data: streak, isLoading: streakLoading } = useSWR<
    { currentStreak?: number } | { error: string }
  >('/api/streaks', fetcher);
  const { data: progress, isLoading: progressLoading } = useSWR<any>(
    '/api/cf/progress',
    fetcher
  );

  const name = (profile as any)?.name || (profile as any)?.full_name || 'coder';
  const currentStreak = (streak as any)?.currentStreak;
  const latestRating = progress?.progress?.ratingHistory?.length
    ? progress.progress.ratingHistory[
        progress.progress.ratingHistory.length - 1
      ]?.newRating
    : undefined;

  return (
    <header className='space-y-4'>
      <motion.div
        className='flex flex-col md:flex-row md:items-end md:justify-between gap-3'
        variants={fadeInUp}
        initial='initial'
        animate='animate'
      >
        <div>
          <h1 className='text-2xl md:text-3xl font-semibold text-balance'>
            {greeting}, {name}! Welcome back to your Training Hub
          </h1>
          <p className='text-muted-foreground'>
            Build rating, keep your streak, and climb the CP ladder.
          </p>
        </div>
        <div className='flex items-center gap-2' role='status' aria-live='polite'>
          <AnimatePresence mode='wait'>
            {streakLoading ? (
              <Skeleton className='h-6 w-28' />
            ) : (
              typeof currentStreak === 'number' && (
                <motion.div variants={fadeIn} initial='initial' animate='animate'>
                  <Badge variant='secondary' aria-label={`${currentStreak} day streak`}>
                    🔥 {currentStreak} day streak
                  </Badge>
                </motion.div>
              )
            )}
          </AnimatePresence>
          <AnimatePresence mode='wait'>
            {progressLoading ? (
              <Skeleton className='h-6 w-24' />
            ) : (
              typeof latestRating === 'number' && (
                <motion.div variants={fadeIn} initial='initial' animate='animate'>
                  <Badge aria-label={`Current rating ${latestRating}`}>
                    Rating {latestRating}
                  </Badge>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      <motion.div variants={fadeInUp} initial='initial' animate='animate'>
        <Card className='border'>
          <CardContent className='p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3'>
            <div>
              <p className='text-sm text-muted-foreground'>Last session</p>
              <p className='font-medium'>
                Resume your practice or start a new focused set.
              </p>
            </div>
            <div className='flex items-center gap-2'>
              <Button aria-label='Resume last practice session'>Resume</Button>
              <Button variant='outline' aria-label='Start a new practice session'>
                New Session
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </header>
  );
}