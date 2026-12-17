'use client';

import { createColumnHelper } from '@tanstack/react-table';

import { type DataTableFeatures } from '../data-table-features';
import { Badge } from '@/components/ui/badge';
import { Tooltip } from '../../tooltip';
import { formatPrice, formatStatus } from '@/lib/utils';
import { format } from 'date-fns';
import { Button } from '../../button';
import { Pencil, Send, Trash } from 'lucide-react';

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<
  DataTableFeatures,
  CourseWithTagsAndModules
>();

export const columns = columnHelper.columns([
  columnHelper.accessor('title', {
    header: 'Título',
  }),
  columnHelper.accessor('description', {
    header: 'Descrição',
  }),
  columnHelper.accessor('tags', {
    header: 'Tags',
    cell: ({ row }) => {
      const tags = row.original.tags;
      const firstTwoTags = tags.slice(0, 2);
      const remainingTags = tags.slice(2);

      return (
        <div className='flex flex-row gap-1'>
          {firstTwoTags.map(tag => (
            <Badge key={`${row.original.id}-${tag.id}`} variant='secondary'>
              {tag.name}
            </Badge>
          ))}
          {remainingTags.length > 0 && (
            <Tooltip content={remainingTags.map(tag => tag.name).join(', ')}>
              <Badge variant='secondary'>{`+ ${remainingTags.length}`}</Badge>
            </Tooltip>
          )}
        </div>
      );
    },
  }),

  columnHelper.accessor('price', {
    header: 'Preço',
    cell: ({ row }) => {
      const { discountPrice, price } = row.original;

      return (
        <div className='flex flex-row gap-1'>
          {!!discountPrice && (
            <span className='text-muted-foreground text-[10px] line-through'>
              {formatPrice(price)}
            </span>
          )}
          {formatPrice(discountPrice ?? price)}
        </div>
      );
    },
  }),
  columnHelper.accessor('modules', {
    header: 'Módulos',
    cell: ({ row }) => {
      const modules = row.original.modules;
      return `${modules.length} módulos`;
    },
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: ({ row }) => {
      const status = row.original.status;

      return (
        <Badge variant={status === 'PUBLISHED' ? 'default' : 'secondary'}>
          {formatStatus(status)}
        </Badge>
      );
    },
  }),
  columnHelper.accessor('createdAt', {
    header: 'Data de criação',
    cell: ({ row }) => {
      const createdAt = row.original.createdAt;

      return format(createdAt, 'dd/MM/yyyy');
    },
  }),
  columnHelper.accessor('actions', {
    header: '',
    cell: () => {
      return (
        <div className='flex flex-row items-center gap-2 justify-end'>
          <Tooltip content='Alterar status para publicado'>
            <Button variant='outline' size='icon'>
              <Send />
            </Button>
          </Tooltip>
          <Tooltip content='Editar curso'>
            <Button variant='outline' size='icon'>
              <Pencil />
            </Button>
          </Tooltip>
          <Tooltip content='Excluir curso'>
            <Button variant='outline' size='icon'>
              <Trash />
            </Button>
          </Tooltip>
        </div>
      );
    },
  }),
]);
