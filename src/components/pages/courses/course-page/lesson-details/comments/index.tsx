'use client';

import { getLessonComments } from '@/actions/course-comments';
import { queryKeys } from '@/constants/query-keys';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import { CommentInput } from './comment-input';

export const LessonComments = () => {
  const params = useParams();
  const lessonId = params.lessonId as string;

  const {} = useQuery({
    queryKey: queryKeys.lessonComments(lessonId),
    queryFn: () => getLessonComments(lessonId),
    enabled: !!lessonId,
  });

  return (
    <div className='flex flex-col gap-6'>
      <h3 className='text-lg font-semibold'>Comentários</h3>

      <CommentInput />
    </div>
  );
};
