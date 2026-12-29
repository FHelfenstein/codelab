'use client';

import { useMutation } from '@tanstack/react-query';
import { Archive, Pencil, Send, Trash } from 'lucide-react';
import { toast } from 'sonner';
import { deleteCourse, updateCourseStatus } from '@/actions/courses';
import { Tooltip } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { AlertDialog } from '@/components/ui/alert-dialog';
import Link from 'next/link';

interface CourseActionsProps {
  course: CourseWithTagsAndModules;
}

export function CourseActions({ course }: CourseActionsProps) {
  const isPublished = course.status === 'PUBLISHED';

  const { mutate: handleUpdateCourseStatus, isPending: isUpdatingStatus } =
    useMutation({
      mutationFn: updateCourseStatus,

      onSuccess: () => {
        toast.success('Status do curso atualizado com sucesso!');
      },

      onError: error => {
        console.error(error);
        toast.error('Erro ao atualizar o status do curso!');
      },
    });

  const { mutateAsync: handleDeleteCourse, isPending: isDeletingCourse } =
    useMutation({
      mutationFn: deleteCourse,
      onSuccess: () => toast.success('Curso excluído com sucesso!'),
      onError: error => {
        console.error(error);
        toast.error('Erro ao tentar excluir o curso!');
      },
    });

  function handleStatusChange() {
    handleUpdateCourseStatus({
      courseId: course.id,
      status: isPublished ? 'DRAFT' : 'PUBLISHED',
    });
  }

  return (
    <div className='flex flex-row items-center gap-2 justify-end'>
      <Tooltip
        content={`Alterar status para ${
          isPublished ? 'Rascunho' : 'Publicado'
        }`}
      >
        <Button
          variant='outline'
          size='icon'
          onClick={handleStatusChange}
          disabled={isUpdatingStatus}
        >
          {isPublished ? <Archive /> : <Send />}
        </Button>
      </Tooltip>

      <Tooltip content='Editar curso'>
        <Link passHref href={`/admin/courses/edit/${course.id}`}>
          <Button variant='outline' size='icon'>
            <Pencil />
          </Button>
        </Link>
      </Tooltip>

      <Tooltip content='Excluir curso'>
        <AlertDialog
          title='Excluir curso'
          description='Tem certeza que deseja excluir este curso? Essa ação não pode ser revertida.'
          onConfirm={() => handleDeleteCourse(course.id)}
        >
          <Button variant='outline' size='icon' disabled={isDeletingCourse}>
            <Trash />
          </Button>
        </AlertDialog>
      </Tooltip>
    </div>
  );
}
