import { Tooltip } from '@/components/ui/tooltip';
import { cn, formatDuration } from '@/lib/utils';
import { CircleCheckBig, CircleX, Video } from 'lucide-react';
import Link from 'next/link';

interface LessonItemProps {
  lesson: CourseLesson;
}

export const LessonItem = ({ lesson }: LessonItemProps) => {
  const currentLessonId = 'cmxahiv8y003qclm4wcsuk0fr'; //lesson.id;
  const completed = false;

  const PrimaryIcon = completed ? CircleCheckBig : Video;
  const SecondaryIcon = completed ? CircleX : CircleCheckBig;

  return (
    <Link
      className={cn(
        'flex items-center gap-2 text-muted-foreground text-sm p-2 hover:bg-muted/50 transition-all rounded-md',
        lesson.id === currentLessonId && 'text-white',
        completed && 'text-primary',
      )}
      href={`/courses/course-slug/module-i/lesson/${lesson.id}`}
    >
      <Tooltip
        content={
          completed ? 'Marcar como não asssitido' : 'Marcar como assistido'
        }
      >
        <button
          type='button'
          className='w-4 min-w-4 h-4 relative group/lesson-button disabled:opacity-50 disabled:cursor-not-allowed'
        >
          <PrimaryIcon className='w-full h-full opacity-100 transition-all group-hover/lesson-button:opacity-0' />
          <SecondaryIcon className='absolute inset-0 w-full h-full opacity-0 transition-all group-hover/lesson-button:opacity-100' />
        </button>
      </Tooltip>

      <p className='line-clamp-1'>{lesson.title}</p>

      <p className='text-xs text-muted-foreground ml-auto'>
        {formatDuration(lesson.durationInMs, true)}
      </p>
    </Link>
  );
};
