import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog/index';
import { InputField } from '@/components/ui/form/input-field';
import { Form } from '@/components/ui/form/primitives';
import {
  CreateCourseFormData,
  ModuleFormData,
  moduleSchema,
} from '@/server/schemas/course';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFormContext } from 'react-hook-form';
import { createId } from '@paralleldrive/cuid2';

type ManageModuleDialogProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export const ManageModuleDialog = ({
  open,
  setOpen,
}: ManageModuleDialogProps) => {
  const { getValues, setValue } = useFormContext<CreateCourseFormData>();

  const form = useForm<ModuleFormData>({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  });

  const isEditing = false;

  const { handleSubmit } = form;

  const onSubmit = (data: ModuleFormData) => {
    const modules = getValues('modules');

    modules.push({
      ...data,
      id: createId(),
      order: 1,
      lessons: [],
    });

    console.log(modules);

    setValue('modules', modules, { shouldDirty: true });
    setOpen(false);
  };

  return (
    <Dialog
      title='Adicionar Módulo'
      open={open}
      setOpen={setOpen}
      width='500px'
      content={
        <Form {...form}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className='flex flex-col gap-6'
          >
            <InputField name='title' label='Título' />
            <InputField
              name='description'
              label='Breve descrição sobre o módulo'
            />
            <Button
              className='max-w-max ml-auto'
              onClick={() => handleSubmit(onSubmit)()}
            >
              {isEditing ? 'Salvar' : 'Adicionar'}
            </Button>
          </form>
        </Form>
      }
    />
  );
};
