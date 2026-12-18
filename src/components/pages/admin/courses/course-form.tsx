'use client';

import { BackButton } from '@/components/ui/back-button';
import { InputField } from '@/components/ui/form/input-field';
import { Form } from '@/components/ui/form/primitives';
import {
  CreateCourseFormData,
  createCourseSchema,
} from '@/server/schemas/course';
import { zodResolver } from '@hookform/resolvers/zod';
import { Separator } from '@/components/ui/separator';
import { useForm } from 'react-hook-form';

export const CourseForm = () => {
  const form = useForm<CreateCourseFormData>({
    resolver: zodResolver(createCourseSchema),
    defaultValues: {
      title: '',
      shortDescription: '',
      price: 0,
      discountPrice: undefined,
      description: '',
      difficulty: 'EASY',
      thumbnail: undefined,
      tagIds: [],
      modules: [],
    },
  });

  const { handleSubmit } = form;

  const onSubmit = (data: CreateCourseFormData) => {
    console.log(data);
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
          <InputField name='price' label='Preço' placeholder='100,00' />
          <InputField
            name='discountPrice'
            label='Preço promocional (opcional)'
            placeholder='Preço promocional'
          />
        </form>
      </Form>
    </>
  );
};
