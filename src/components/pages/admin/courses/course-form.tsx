'use client';

import { BackButton } from '@/components/ui/back-button';
import { InputField } from '@/components/ui/form/input-field';
import { Form } from '@/components/ui/form/primitives';
import {
  CreateCourseFormData,
  CreateCourseFormInput,
  createCourseSchema,
} from '@/server/schemas/course';
import { zodResolver } from '@hookform/resolvers/zod';
import { Separator } from '@/components/ui/separator';
import { useForm } from 'react-hook-form';
import MultipleSelector, { Option } from '@/components/ui/multiple-selector';
import { FormField } from '@/components/ui/form/field';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '@/constants/query-keys';
import {
  createCourse,
  createCourseTag,
  getCourseTags,
} from '@/actions/courses';
import { useMemo } from 'react';
import { SelectField } from '@/components/ui/form/select-field';
import { formatDifficulty } from '@/lib/utils';
import { CourseDifficulty } from '@/generated/prisma';
import { Button } from '@/components/ui/button';
import { Dropzone } from '@/components/ui/dropzone';
import { Editor } from '@/components/ui/editor';
import { ModulesList } from './modules-list';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export const CourseForm = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const isEditing = false;

  const form = useForm<CreateCourseFormInput, unknown, CreateCourseFormData>({
    resolver: zodResolver(createCourseSchema),
    defaultValues: {
      title: '',
      shortDescription: '',
      price: 0,
      discountPrice: '' as unknown as number,
      description: '',
      difficulty: 'EASY',
      thumbnail: undefined,
      tagIds: [],
      modules: [],
    },
  });

  const { handleSubmit, setValue, watch } = form;

  const tagIds =
    watch('tagIds'); /**pega em tempo real todos os Id´s de tag´s */

  const { mutate: handleCreateTag, isPending: isAddtingTag } = useMutation({
    mutationFn: createCourseTag,
    onSuccess: newTag => {
      queryClient.invalidateQueries({ queryKey: queryKeys.courseTags });

      setValue('tagIds', [...tagIds, newTag.id], { shouldValidate: true });
    },
  });

  const { mutate: handleCreateCourse, isPending: isCreatingCourse } =
    useMutation({
      mutationFn: createCourse,
      onSuccess: () => {
        toast.success('Curso criado com sucesso!');
        router.push('/admin/courses');
      },
      onError: error => {
        console.log(error);
        toast.error(
          'Ocorreu um erro ao criar o curso, Tente novamente mais tarde.',
        );
      },
    });

  const { data: tagsData } = useQuery({
    queryKey: queryKeys.courseTags,
    queryFn: () => getCourseTags(),
  });

  const tagsOptions = useMemo(() => {
    if (!Array.isArray(tagsData)) return [];
    return tagsData.map(tag => ({
      label: tag.name,
      value: tag.id,
    }));
  }, [tagsData]);

  const selectedTags = useMemo(() => {
    return tagsOptions.filter(tag => tagIds.includes(tag.value));
  }, [tagsOptions, tagIds]);

  const difficultyOptions = [
    {
      label: formatDifficulty(CourseDifficulty.EASY),
      value: CourseDifficulty.EASY,
    },
    {
      label: formatDifficulty(CourseDifficulty.MEDIUM),
      value: CourseDifficulty.MEDIUM,
    },
    {
      label: formatDifficulty(CourseDifficulty.HARD),
      value: CourseDifficulty.HARD,
    },
  ];

  const handleChangeTags = (value: Option[]) => {
    const tagToCreate = value.find(
      tag => !tagsOptions.find(t => t.value === tag.value),
    );

    if (tagToCreate) {
      handleCreateTag(tagToCreate.value);
      return;
    }

    setValue(
      'tagIds',
      value.map(option => option.value),
      {
        shouldValidate: true,
      },
    );
  };

  const onSubmit = (data: CreateCourseFormData) => {
    const dataWithOrder: CreateCourseFormData = {
      ...data,
      modules: data.modules.map((mod, index) => ({
        ...mod,
        order: index + 1,
        lessons: mod.lessons.map((lesson, index) => ({
          ...lesson,
          order: index + 1,
        })),
      })),
    };

    handleCreateCourse(dataWithOrder);
  };

  return (
    <>
      <BackButton />

      <div>
        <h1 className='text-2xl font-bold'>Criar curso</h1>
        <p className='text-muted-foreground mt-2'>
          Preencha o formulário abaixo para adicionar um novo curso
        </p>
      </div>

      <Separator className='my-2' />

      <Form {...form}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className='grid md:grid-cols-2 gap-6'
        >
          <InputField
            name='title'
            label='Título'
            placeholder='Informe um título'
          />
          <InputField
            name='shortDescription'
            label='Descrição curta (opcional)'
            placeholder='Informe uma descrição resumida.'
          />
          <InputField
            name='price'
            label='Preço'
            placeholder='100,00'
            type='number'
          />
          <InputField
            name='discountPrice'
            label='Preço promocional (opcional)'
            placeholder='Preço promocional'
            type='number'
          />
          <FormField name='tagIds' label='Tags'>
            {() => (
              <MultipleSelector
                options={tagsOptions}
                placeholder='Selecione as tags'
                creatable
                onChange={value => {
                  handleChangeTags(value);
                }}
                value={selectedTags}
                disabled={isAddtingTag}
              />
            )}
          </FormField>
          <SelectField
            name='difficulty'
            label='Dificuldade'
            options={difficultyOptions}
          />
          <FormField
            name='thumbnail'
            label='Thumbnail'
            className='col-span-full'
          >
            {({ field }) => (
              <Dropzone file={field.value} setFile={field.onChange} />
            )}
          </FormField>

          <FormField
            name='description'
            label='Descrição'
            className='col-span-full'
          >
            {({ field }) => (
              <Editor value={field.value} onChange={field.onChange} />
            )}
          </FormField>

          <Separator className='my-2 col-span-full' />
          <ModulesList />

          <div className='col-span-full flex justify-end'>
            <Button type='submit' disabled={isCreatingCourse}>
              {isEditing ? 'Salvar alterações' : 'Criar curso'}
            </Button>
          </div>
        </form>
      </Form>
    </>
  );
};
