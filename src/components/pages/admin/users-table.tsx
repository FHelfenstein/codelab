'use client';

import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { columns } from '@/components/ui/data-table/users/columns';
import { Input } from '@/components/ui/input';
import { formatName } from '@/lib/utils';
import { useMemo, useState } from 'react';
import { SendNotificationDialog } from './send-notification-dialog';

type UsersTableProps = {
  users: AdminUser[];
};

export const UsersTable = ({ users }: UsersTableProps) => {
  const [search, setSearch] = useState('');
  const [showNotificationDialog, setShowNotificationDialog] = useState(false);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const lowerSearch = search.toLocaleLowerCase();

      const nameMatch = formatName(user.firstName, user.lastName)
        .toLocaleLowerCase()
        .includes(lowerSearch);

      const emailMath = user.email.toLocaleLowerCase().includes(lowerSearch);

      return nameMatch || emailMath;
    });
  }, [users, search]);

  return (
    <>
      <div className='flex items-center justify-between gap-4'>
        <Input
          placeholder='Pesquisar usuário'
          className='max-w-[400px]'
          value={search}
          onChange={({ target }) => setSearch(target.value)}
        />

        <Button onClick={() => setShowNotificationDialog(true)}>
          Enviar Notificação
        </Button>
      </div>

      <DataTable columns={columns} data={filteredUsers} />

      <SendNotificationDialog
        open={showNotificationDialog}
        setOpen={setShowNotificationDialog}
      />
    </>
  );
};
