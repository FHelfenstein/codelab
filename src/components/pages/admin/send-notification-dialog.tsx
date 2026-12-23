'use client';

import { sendNotifications } from '@/actions/notification';
import { showMessage } from '@/adapters/showMessage';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { InputField } from '@/components/ui/form/input-field';
import { Form } from '@/components/ui/form/primitives';
import { TextareaField } from '@/components/ui/form/text-area-field';
import {
  createNotificationSchema,
  CreateNotificationSchema,
} from '@/server/schemas/notifications';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';

type SendNotificationDialogProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export const SendNotificationDialog = ({
  open,
  setOpen,
}: SendNotificationDialogProps) => {
  const form = useForm<CreateNotificationSchema>({
    resolver: zodResolver(createNotificationSchema),
    defaultValues: {
      title: '',
      content: '',
      link: '',
    },
  });

  const { mutate: handleSendNotification } = useMutation({
    mutationFn: sendNotifications,
    onSuccess: () => {
      showMessage.success('Notificação enviada com sucesso.');
      setOpen(false);
    },
    onError: error => {
      console.log(error);
      showMessage.error('Erro ao enviar notificação.');
    },
  });

  const { handleSubmit } = form;

  const onSubmit = (data: CreateNotificationSchema) => {
    handleSendNotification(data);
  };

  return (
    <Dialog
      title='Enviar Notificação'
      open={open}
      setOpen={setOpen}
      content={
        <div className='text-sm text-muted-foreground mb-6'>
          <p>
            Preencha o formulário abaixo e envie uma notificação para todos os
            usuários.
          </p>

          <Form {...form}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className='flex flex-col gap-4'
            >
              <InputField name='title' label='Título' />
              <TextareaField name='content' label='Conteúdo' />
              <InputField name='link' label='Link' type='url' />

              <Button type='submit' className='mt-2 max-w-max ml-auto'>
                Enviar
              </Button>
            </form>
          </Form>
        </div>
      }
    />
  );
};
