import { getCourse } from '@/actions/courses';
import { CourseProgress } from '@/components/pages/courses/courses-details/course-progress';
import { BackButton } from '@/components/ui/back-button';
import { Badge } from '@/components/ui/badge';
import { EditorPreview } from '@/components/ui/editor';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { prisma } from '@/lib/prisma';
import { cn, formatDifficulty, formatDuration } from '@/lib/utils';
import { format } from 'date-fns';
import {
  Calendar,
  Camera,
  ChartColumnIncreasing,
  CirclePlay,
  Clock,
  LayoutDashboard,
} from 'lucide-react';
import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';

type CourseDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: CourseDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { course } = await getCourse(slug);

  if (!course)
    return {
      title: 'Curso não encontrado',
    };

  return {
    title: course.title,
    description: course.shortDescription,
    openGraph: {
      images: [course.thumbnail],
    },
  };
}

export async function generateStaticParams() {
  const courses = await prisma.course.findMany({
    select: {
      slug: true,
    },
  });

  return courses.map(course => ({
    slug: course.slug,
  }));
}

export default async function CourseDetailsPage({
  params,
}: CourseDetailsPageProps) {
  const { slug } = await params;

  const { course } = await getCourse(slug);

  if (!course) return notFound();

  const totalLessons = course.modules.reduce((sum, mod) => {
    return sum + mod.lessons.length;
  }, 0);

  const totalDuration = course.modules.reduce((sum, mod) => {
    return (
      sum + mod.lessons.reduce((sum, lesson) => sum + lesson.durationInMs, 0)
    );
  }, 0);

  const details = [
    {
      icon: Clock,
      label: 'Duração',
      value: formatDuration(totalDuration),
    },
    {
      icon: Camera,
      label: 'Aulas',
      value: `${totalLessons} aulas`,
    },
    {
      icon: ChartColumnIncreasing,
      label: 'Dificuldade',
      value: formatDifficulty(course.difficulty),
    },
    {
      icon: Calendar,
      label: 'Data de publicação',
      value: format(course.createdAt, 'dd/MM/yyyy'),
    },
  ];

  return (
    <section className='flex flex-col'>
      <div className='flex flex-col justify-between gap-6 md:flex-row'>
        <div>
          <BackButton />

          <h1 className='text-3xl sm:text-4xl font-bold mt-6'>
            {course.title}
          </h1>
          {course?.shortDescription && (
            <p className='text-muted-foreground mt-1'>
              {course.shortDescription}
            </p>
          )}
          <div className='flex items-center flex-wrap gap-2 mt-5'>
            {course.tags.map(tag => (
              <Badge key={tag.id}>{tag.name}</Badge>
            ))}
          </div>
        </div>

        <Image
          src={course.thumbnail}
          alt={course.title}
          width={300}
          height={400}
          className='aspect-video w-full object-cover rounded-2xl border border-primary md:w-auto'
        />
      </div>

      <Separator className='my-6' />

      <div className='w-full grid md:grid-cols-[1fr_400px] gap-10'>
        <Tabs defaultValue='overview'>
          <TabsList className='w-full md:max-w-[300px]'>
            <TabsTrigger value='overview'>
              <LayoutDashboard />
              Visão geral
            </TabsTrigger>

            <TabsTrigger value='content'>
              <CirclePlay />
              Conteúdo
            </TabsTrigger>
          </TabsList>

          <TabsContent value='overview'>
            {
              <EditorPreview
                className='opacity-90 mt-4'
                value={course.description}
              />
            }

            <Separator className='my-6' />

            <div className='grid grid-cols-2 gap-6'>
              {details.map(detail => (
                <div key={detail.label} className='flex items-center gap-2'>
                  <div className='w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center'>
                    <detail.icon size={20} />
                  </div>
                  <div>
                    <p className='text-sm text-muted-foreground font-medium'>
                      {detail.label}
                    </p>
                    <p>{detail.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value='content' className='mt-4 flex flex-col gap-6'>
            {course.modules.map((mod, index) => (
              <div
                key={mod.id}
                className='flex items-center gap-4 bg-muted p-4 rounded-2xl'
              >
                <div
                  className={cn(
                    'w-12 h-12 min-w-12 flex items-center justify-center border-2 border-primary',
                    'text-primary font-bold text-2xl rounded-full bg-primary/10',
                  )}
                >
                  {index + 1}
                </div>

                <div>
                  <div className='flex items-center gap-2'>
                    <p className='sm:text-xl font-bold'>{mod.title}</p>
                    <Badge variant='outline'>
                      {mod.lessons.length} aula
                      {mod.lessons.length === 1 ? '' : 's'}
                    </Badge>
                  </div>
                  {!!mod.description && (
                    <p className='text-sm sm:text-base text-muted-foreground mt-1'>
                      {mod.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>

        <CourseProgress course={course} />
      </div>
    </section>
  );
}
