'use client';

import dynamic from 'next/dynamic';

const VideoPlayer = dynamic(() => import('./video-player'), { ssr: false });

type LessonPlayerProps = {
  lesson: CourseLesson;
};

export const LessonPlayer = ({ lesson }: LessonPlayerProps) => {
  const videoId = lesson.videoId;
  const autoplay = false;

  return (
    <div key={videoId} className='overflow-hidden w-full aspect-video bg-black'>
      <VideoPlayer videoId={videoId} autoplay={autoplay} />
    </div>
  );
};
