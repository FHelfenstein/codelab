'use client';

import { createColumnHelper } from '@tanstack/react-table';
import { type DataTableFeatures } from '../data-table-features';
import { cn } from '@/lib/utils';
import { Avatar } from '../../avatar';

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, RankingUser>();

export const columns = columnHelper.columns([
  columnHelper.accessor('position', {
    header: 'Posição',
    cell: ({ row }) => {
      const position = row.original.position;
      return (
        <p
          className={cn(
            'text-lg text-muted-foreground font-semibold border border-muted-foreground',
            'rounded-full w-10 h-10 flex items-center justify-center',
            position <= 3 && 'text-primary text-xl',
            position === 1 &&
              'border-primary drop-shadow-lg drop-shadow-primary bg-primary/10',
          )}
        >
          {position}
        </p>
      );
    },
  }),
  columnHelper.accessor('name', {
    header: 'Usuário',
    cell: ({ row }) => {
      const user = row.original;

      return (
        <div className='flex items-center gap-2 p-2'>
          <Avatar src={user.imageUrl} />
          <p>{user.name}</p>
        </div>
      );
    },
  }),
  columnHelper.accessor('completedLessons', {
    header: 'Aulas concluídas',
  }),
]);
