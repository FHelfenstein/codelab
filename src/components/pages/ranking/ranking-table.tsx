'use client';

import { DataTable } from '@/components/ui/data-table';
import { columns } from '@/components/ui/data-table/ranking/columns';

type RankingTableProps = {
  ranking: RankingUser[];
};

export const RankingTable = ({ ranking }: RankingTableProps) => {
  return (
    <>
      <div className='flex items-center justify-between gap-4'></div>

      <DataTable columns={columns} data={ranking} pagination={false} />
    </>
  );
};
