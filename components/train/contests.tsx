'use client';

import useSWR from 'swr';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeIn, staggerContainer, staggerItem } from '@/lib/animation-config';
import { ContestsSkeleton } from './skeletons';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export function UpcomingContests() {
  const { data, isLoading } = useSWR<{
    contests: {
      id: string;
      name: string;
      date: string;
      type: 'group' | 'public';
    }[];
  }>('/api/contests/upcoming', fetcher);
  const contests = data?.contests || [];

  return (
    <Card className='border h-full'>
      <CardHeader className='pb-2'>
        <CardTitle>Upcoming Contests</CardTitle>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode='wait'>
          {isLoading ? (
            <motion.div
              key='loading'
              variants={fadeIn}
              initial='initial'
              animate='animate'
              exit='exit'
            >
              <ContestsSkeleton />
            </motion.div>
          ) : contests.length === 0 ? (
            <motion.div
              key='empty'
              variants={fadeIn}
              initial='initial'
              animate='animate'
              exit='exit'
              className='text-sm text-muted-foreground'
              role='status'
            >
              No upcoming contests found for your groups yet.
            </motion.div>
          ) : (
            <motion.div
              key='content'
              variants={staggerContainer}
              initial='initial'
              animate='animate'
              className='space-y-3'
            >
              {contests.map(c => (
                <motion.div
                  key={c.id}
                  variants={staggerItem}
                  className='rounded-md border p-3'
                >
                  <div className='flex flex-wrap items-center gap-2'>
                    <span className='font-medium'>{c.name}</span>
                    <Badge variant='outline' aria-label={`Contest type ${c.type}`}>
                      {c.type}
                    </Badge>
                    <span
                      className='ml-auto text-sm text-muted-foreground'
                      aria-label={`Contest date ${c.date}`}
                    >
                      {c.date}
                    </span>
                  </div>
                  <div className='mt-2'>
                    <Button
                      size='sm'
                      variant='outline'
                      aria-label={`Set reminder for ${c.name}`}
                    >
                      Set Reminder
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
