'use client';

import useSWR, { type Fetcher } from 'swr';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeIn, staggerContainer, staggerItem } from '@/lib/animation-config';
import { ProblemRecosSkeleton } from './skeletons';

const getJSON = async <T,>(url: string): Promise<T> =>
  fetch(url).then(r => r.json() as Promise<T>);
const postJSON = async <T,>(url: string, body: unknown): Promise<T> =>
  fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  }).then(r => r.json() as Promise<T>);

function cfUrl(contestId: number, index: string) {
  return `https://codeforces.com/problemset/problem/${contestId}/${index}`;
}

type CFProblem = {
  contestId: number;
  index: string;
  name: string;
  rating?: number;
  tags?: string[];
};
type ProfileResponse =
  | {
      cf_handle?: string;
      cf_verified?: boolean;
      name?: string;
      full_name?: string;
    }
  | { error: string };
type RecosResponse = { problems: CFProblem[]; total?: number; error?: string };
type RecosKey = readonly [
  'practice-generate',
  number,
  number,
  string | undefined,
  string[] | undefined,
  number
];

const QUICK_TAGS = ['greedy', 'dp', 'math', 'implementation', 'graphs'];

export function ProblemRecos() {
  const { data: profile } = useSWR<ProfileResponse>('/api/profile', getJSON);
  const { data: progress } = useSWR<any>('/api/cf/progress', getJSON);

  const latestRating = progress?.progress?.ratingHistory?.length
    ? progress.progress.ratingHistory[
        progress.progress.ratingHistory.length - 1
      ]?.newRating
    : undefined;

  const defaultMin =
    typeof latestRating === 'number' ? Math.max(800, latestRating - 200) : 900;
  const defaultMax =
    typeof latestRating === 'number' ? latestRating + 150 : 1400;

  const [min, setMin] = useState<number>(defaultMin);
  const [max, setMax] = useState<number>(defaultMax);
  const [tags, setTags] = useState<string[]>([]);
  const [count, setCount] = useState<number>(6);

  const handle = (profile as any)?.cf_verified
    ? (profile as any)?.cf_handle
    : undefined;

  const recosKey: RecosKey = useMemo(
    () => [
      'practice-generate',
      min,
      max,
      handle,
      tags.length ? tags : undefined,
      count,
    ],
    [min, max, handle, tags, count]
  );

  const recosFetcher: Fetcher<RecosResponse, RecosKey> = async ([
    ,
    ratingMin,
    ratingMax,
    h,
    t,
    c,
  ]: RecosKey) =>
    postJSON<RecosResponse>('/api/practice/generate', {
      count: c,
      ratingMin,
      ratingMax,
      tags: t,
      handle: h,
    });

  const { data, isLoading, mutate } = useSWR<RecosResponse, Error, RecosKey>(
    recosKey,
    recosFetcher
  );
  const recos: CFProblem[] = data?.problems || [];

  function toggleTag(tag: string) {
    setTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  }

  function preset(type: 'warmup' | 'grind' | 'peak') {
    const base = typeof latestRating === 'number' ? latestRating : 1200;
    if (type === 'warmup') {
      setMin(Math.max(800, base - 200));
      setMax(Math.max(900, base - 50));
    } else if (type === 'grind') {
      setMin(Math.max(800, base - 50));
      setMax(base + 150);
    } else {
      setMin(base + 150);
      setMax(base + 300);
    }
  }

  return (
    <Card className='border h-full'>
      <CardHeader className='pb-2'>
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
          <CardTitle>Recommended Problems</CardTitle>
          <div className='flex flex-wrap items-center gap-2' role='group' aria-label='Difficulty presets'>
            <Button
              size='sm'
              variant='outline'
              onClick={() => preset('warmup')}
              aria-label='Set warmup difficulty range'
            >
              Warmup
            </Button>
            <Button
              size='sm'
              variant='outline'
              onClick={() => preset('grind')}
              aria-label='Set grind difficulty range'
            >
              Grind
            </Button>
            <Button
              size='sm'
              variant='outline'
              onClick={() => preset('peak')}
              aria-label='Set peak difficulty range'
            >
              Peak
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className='space-y-4'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-3'>
          <div className='flex flex-col sm:flex-row items-end gap-2'>
            <div className='flex-1 w-full'>
              <label className='text-xs text-muted-foreground' htmlFor='rating-min'>
                Min rating
              </label>
              <Input
                id='rating-min'
                type='number'
                inputMode='numeric'
                min={800}
                max={3900}
                value={min}
                onChange={e => setMin(Number(e.target.value || 0))}
                aria-label='Minimum problem rating'
              />
            </div>
            <div className='flex-1 w-full'>
              <label className='text-xs text-muted-foreground' htmlFor='rating-max'>
                Max rating
              </label>
              <Input
                id='rating-max'
                type='number'
                inputMode='numeric'
                min={min}
                max={4000}
                value={max}
                onChange={e => setMax(Number(e.target.value || 0))}
                aria-label='Maximum problem rating'
              />
            </div>
            <div className='w-full sm:w-24'>
              <label className='text-xs text-muted-foreground' htmlFor='problem-count'>
                Count
              </label>
              <Input
                id='problem-count'
                type='number'
                inputMode='numeric'
                min={3}
                max={20}
                value={count}
                onChange={e =>
                  setCount(
                    Math.min(20, Math.max(3, Number(e.target.value || 0)))
                  )
                }
                aria-label='Number of problems to generate'
              />
            </div>
          </div>

          <div className='md:col-span-2'>
            <div className='flex flex-wrap items-center gap-2'>
              {QUICK_TAGS.map(t => (
                <Button
                  key={t}
                  type='button'
                  size='sm'
                  variant={tags.includes(t) ? 'default' : 'outline'}
                  onClick={() => toggleTag(t)}
                  aria-pressed={tags.includes(t)}
                  aria-label={`Toggle ${t} tag filter`}
                >
                  {t}
                </Button>
              ))}
              <Button
                type='button'
                size='sm'
                onClick={() => mutate()}
                className='ml-auto'
                aria-label='Refresh recommendations'
              >
                Refresh
              </Button>
            </div>
            <p className='mt-1 text-xs text-muted-foreground' role='status'>
              {handle
                ? 'Excluding solved for your CF handle.'
                : 'Link your CF handle to exclude solved problems.'}
            </p>
          </div>
        </div>

        <AnimatePresence mode='wait'>
          {isLoading ? (
            <motion.div
              key='loading'
              variants={fadeIn}
              initial='initial'
              animate='animate'
              exit='exit'
            >
              <ProblemRecosSkeleton />
            </motion.div>
          ) : recos.length === 0 ? (
            <motion.div
              key='empty'
              variants={fadeIn}
              initial='initial'
              animate='animate'
              exit='exit'
              className='text-sm text-muted-foreground'
              role='status'
            >
              No recommendations found for the current filters. Try widening the
              rating window or clearing tags.
            </motion.div>
          ) : (
            <motion.div
              key='content'
              variants={staggerContainer}
              initial='initial'
              animate='animate'
              className='grid grid-cols-1 md:grid-cols-2 gap-3'
            >
              {recos.map(p => (
                <motion.div
                  key={`${p.contestId}${p.index}`}
                  variants={staggerItem}
                  className='rounded-md border p-3'
                >
                  <div className='flex flex-wrap items-center gap-2'>
                    <span className='font-medium text-pretty'>{p.name}</span>
                    {typeof p.rating === 'number' && (
                      <Badge aria-label={`Difficulty rating ${p.rating}`}>
                        CF {p.rating}
                      </Badge>
                    )}
                    {p.tags?.slice(0, 3).map(t => (
                      <Badge key={t} variant='outline' aria-label={`Tag ${t}`}>
                        {t}
                      </Badge>
                    ))}
                    <span className='ml-auto text-sm text-muted-foreground'>
                      {p.contestId}
                      {p.index}
                    </span>
                  </div>
                  <div className='mt-2 flex gap-2'>
                    <Button size='sm' asChild>
                      <a
                        href={cfUrl(p.contestId, p.index)}
                        target='_blank'
                        rel='noopener noreferrer'
                        aria-label={`Solve problem ${p.name}`}
                      >
                        Solve
                      </a>
                    </Button>
                    <Button
                      size='sm'
                      variant='outline'
                      aria-label={`Add ${p.name} to list`}
                    >
                      Add to List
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
