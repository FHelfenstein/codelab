import { getNewUsersStats, getPurchasedCoursesStats } from '@/actions/stats';
import { StatsCharts } from '@/components/pages/admin/stats-charts';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const [newUsersStats, purchasedCoursesStats] = await Promise.all([
    getNewUsersStats(),
    getPurchasedCoursesStats(),
  ]);

  return (
    <>
      <StatsCharts
        newUsersStats={newUsersStats}
        purchasedCoursesStats={purchasedCoursesStats}
      />
    </>
  );
}
