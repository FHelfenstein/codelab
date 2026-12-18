'use client';

import { createColumnHelper } from '@tanstack/react-table';
import { type DataTableFeatures } from '../data-table-features';
import { formatName } from '@/lib/utils';
import { format } from 'date-fns';
import { Avatar } from '../../avatar';

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, AdminUser>();

export const columns = columnHelper.columns([
  columnHelper.accessor('firstName', {
    header: 'Nome',
    cell: ({ row }) => {
      const user = row.original;
      const fullName = formatName(user.firstName, user.lastName);
      return (
        <div className='flex flex-row items-center gap-2 p-2'>
          <Avatar src={user.imageUrl} fallback={fullName} />
          <p className='font-medium'>{fullName}</p>
        </div>
      );
    },
  }),
  columnHelper.accessor('email', {
    header: 'Email',
  }),
  columnHelper.accessor('purchasedCourses', {
    header: 'Cursos comprados',
  }),
  columnHelper.accessor('completedLessons', {
    header: 'Aulas concluídas',
  }),
  columnHelper.accessor('createdAt', {
    header: 'Data de criação',
    cell: ({ row }) => {
      const user = row.original;

      return format(user.createdAt, 'dd/MM/yyyy HH:mm');
    },
  }),
]);
