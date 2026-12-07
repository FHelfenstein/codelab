import { CourseLesson } from '@/generated/prisma';
import { LessonPlayer } from './lesson-player';

interface LessonDetailsProps {
  lesson: CourseLesson;
}

export const LessonDetails = ({ lesson }: LessonDetailsProps) => {
  return (
    <>
      {/**Lesson Player */}
      <LessonPlayer lesson={lesson} />

      <div className='p-6 flex flex-col gap-6'>
        <p className='text-muted-foreground'>{lesson.description}</p>

        {/**LessonCommensts */}
      </div>
    </>
  );
};
