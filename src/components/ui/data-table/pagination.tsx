'use client';

import type { ReactTable, RowData } from '@tanstack/react-table';

import type { DataTableFeatures } from './data-table-features';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../Select/primitives';

import { Button } from '../button';

interface PaginationProps<TData extends RowData> {
  table: ReactTable<DataTableFeatures, TData>;
}

export const Pagination = <TData extends RowData>({
  table,
}: PaginationProps<TData>) => {
  // Estado atual da paginação
  const pageSize = table.state.pagination.pageSize;
  const pageIndex = table.state.pagination.pageIndex;

  // Informações totais
  const totalPages = table.getPageCount();
  const totalRows = table.getRowCount();

  // Intervalo de registros exibidos
  const firstRow = totalRows === 0 ? 0 : pageIndex * pageSize + 1;

  const lastRow = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <div className='flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between'>
      {/* Quantidade de registros por página */}
      <div className='flex items-center gap-2'>
        <span className='text-sm text-muted-foreground whitespace-nowrap'>
          Registros por página:
        </span>

        <Select
          value={String(pageSize)}
          onValueChange={value => {
            table.setPageSize(Number(value));
          }}
        >
          <SelectTrigger className='w-[80px]'>
            <SelectValue placeholder='10' />
          </SelectTrigger>

          <SelectContent>
            {[10, 20, 30, 50, 100].map(size => (
              <SelectItem key={size} value={String(size)}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Informações dos registros */}
      <div className='text-sm text-muted-foreground whitespace-nowrap'>
        Exibindo {firstRow} a {lastRow} de {totalRows} registros
      </div>

      {/* Navegação entre páginas */}
      <div className='flex items-center justify-end gap-2'>
        <span className='text-sm text-muted-foreground whitespace-nowrap'>
          Página {totalPages === 0 ? 0 : pageIndex + 1} de {totalPages}
        </span>

        <Button
          variant='outline'
          size='sm'
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Anterior
        </Button>

        <Button
          variant='outline'
          size='sm'
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Próxima
        </Button>
      </div>
    </div>
  );
};
