'use client';

import useSWR from 'swr';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeIn, staggerContainer, staggerItem } from '@/lib/animation-config';
import { TopicLadderSkeleton } from './skeletons';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export function TopicLadder() {
  const { data, isLoading } = useSWR<{
    tags: { tag: string; accuracy: number }[];
  }>('/api/analytics/tag-accuracy?range=30d', fetcher);

  const tags = data?.tags?.slice(0, 9) || [];

  return (
    <Card className='border h-full'>
      <CardHeader className='pb-2'>
        <CardTitle>Topic Ladder</CardTitle>
      </CardHeader>
      <CardContent className='overflow-x-auto'>
        <AnimatePresence mode='wait'>
          {isLoading ? (
            <motion.div
              key='loading'
              variants={fadeIn}
              initial='initial'
              animate='animate'
              exit='exit'
            >
              <TopicLadderSkeleton />
            </motion.div>
          ) : tags.length === 0 ? (
            <motion.div
              key='empty'
              variants={fadeIn}
              initial='initial'
              animate='animate'
              exit='exit'
              className='text-sm text-muted-foreground'
              role='status'
            >
              No attempts yet. Start solving to unlock insights.
            </motion.div>
          ) : (
            <motion.div
              key='content'
              variants={staggerContainer}
              initial='initial'
              animate='animate'
              className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 min-w-[280px]'
            >
              {tags.map(t => (
                <motion.div
                  key={t.tag}
                  variants={staggerItem}
                  className='rounded-md border p-3 bg-card'
                >
                  <div className='flex items-center justify-between mb-2'>
                    <span className='font-medium'>{t.tag}</span>
                    <span
                      className='text-sm text-muted-foreground'
                      aria-label={`${Math.round(Math.min(100, Math.max(0, t.accuracy)))} percent accuracy`}
                    >
                      {Math.round(Math.min(100, Math.max(0, t.accuracy)))}%
                    </span>
                  </div>
                  <Progress
                    value={Math.min(100, Math.max(0, t.accuracy))}
                    aria-label={`Accuracy progress for ${t.tag}`}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
