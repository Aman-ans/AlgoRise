'use client';

import { TrainHeader } from '@/components/train/header';
import { DailyChallenge } from '@/components/train/daily-challenge';
import { TopicLadder } from '@/components/train/topic-ladder';
import { ProblemRecos } from '@/components/train/problem-recos';
import { Speedrun } from '@/components/train/speedrun';
import { UpcomingContests } from '@/components/train/contests';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/animation-config';

export default function TrainingHub() {
  return (
    <main className='min-h-screen bg-background text-foreground'>
      <motion.section
        className='max-w-7xl mx-auto content-padding section-spacing'
        variants={staggerContainer}
        initial='initial'
        animate='animate'
      >
        <motion.div variants={staggerItem}>
          <TrainHeader />
        </motion.div>

        {/* Row 1: Topic Ladder + Daily Challenge */}
        <motion.div
          className='grid grid-cols-1 lg:grid-cols-3 card-spacing'
          variants={staggerItem}
        >
          <div className='lg:col-span-2'>
            <TopicLadder />
          </div>
          <div className='lg:col-span-1'>
            <DailyChallenge />
          </div>
        </motion.div>

        {/* Row 2: Problem Recos + Speedrun */}
        <motion.div
          className='grid grid-cols-1 lg:grid-cols-3 card-spacing'
          variants={staggerItem}
        >
          <div className='lg:col-span-2'>
            <ProblemRecos />
          </div>
          <div className='lg:col-span-1'>
            <Speedrun />
          </div>
        </motion.div>

        {/* Row 3: Contests */}
        <motion.div className='grid grid-cols-1 card-spacing' variants={staggerItem}>
          <UpcomingContests />
        </motion.div>
      </motion.section>
    </main>
  );
}
