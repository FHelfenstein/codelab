import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog/index';
import { InputField } from '@/components/ui/form/input-field';
import { Form } from '@/components/ui/form/primitives';
import {
  CreateCourseFormData,
  ModuleFormData,
  ModuleFormItem,
  moduleSchema,
} from '@/server/schemas/course';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFormContext } from 'react-hook-form';
import { createId } from '@paralleldrive/cuid2';
import { useEffect } from 'react';

type ManageModuleDialogProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  initialData?: ModuleFormItem | null;
  setInitialData: (data: ModuleFormItem | null) => void;
};

export const ManageModuleDialog = ({
  open,
  setOpen,
  initialData,
  setInitialData,
}: ManageModuleDialogProps) => {
  const {
    getValues,
    setValue,
    reset: resetForm,
  } = useFormContext<CreateCourseFormData>();

  const form = useForm<ModuleFormData>({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  });

  const isEditing = !!initialData;

  const { handleSubmit, reset } = form;

  useEffect(() => {
    if (open && initialData) {
      reset(initialData);
    }
  }, [open, initialData, reset]);

  useEffect(() => {
    if (!open) {
      reset({ title: '', description: '' });
      setInitialData(null);
    }
  }, [open, setInitialData, reset]);

  const onSubmit = (data: ModuleFormData) => {
    const modules = getValues('modules');

    /**Edição dos dados */
    if (isEditing) {
      const updateModules = modules.map(mod => {
        if (mod.id === initialData.id) {
          return { ...mod, ...data };
        }

        return mod; /**caso não for o id do módulo que está sendo atualizado retorno o mod  */
      });
      setValue('modules', updateModules, { shouldValidate: true });
      resetForm(getValues());
      setOpen(false);
      return;
    }

    /**Inserção dos dados */
    modules.push({
      ...data,
      id: createId(),
      order: 1,
      lessons: [],
    });

    setValue('modules', modules, { shouldValidate: true });
    resetForm(getValues());
    setOpen(false);
  };

  return (
    <Dialog
      title={isEditing ? 'Editar Módulo' : 'Adicionar Módulo'}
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
