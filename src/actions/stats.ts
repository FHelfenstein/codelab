'use server';

import { prisma } from '@/lib/prisma';

/**Função que lê as últimas 7 datas da maior para a menor */
const getLastSevenDays = () => {
  const dates = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0);
    dates.push(date);
  }
  return dates;
};

export const getNewUsersStats = async (): Promise<StatsChartData[]> => {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const users = await prisma.user.groupBy({
    by: ['createdAt'],
    where: {
      createdAt: {
        gte: sevenDaysAgo,
      },
    },
    _count: {
      _all: true,
    },
    orderBy: {
      createdAt: 'asc',
    },
  });

  const lastSevenDays = getLastSevenDays();
  /*
  const usersCounts = new Map(
    users.map(user => [
      user.createdAt.toISOString().split('T')[0],
      user._count._all,
    ]),
  );
  */
  const usersCounts = new Map<string, number>();

  users.forEach(user => {
    const date = user.createdAt.toISOString().split('T')[0];
    const currentCount = usersCounts.get(date) || 0;
    usersCounts.set(date, currentCount + user._count._all);
  });

  return lastSevenDays.map(date => ({
    date,
    count: usersCounts.get(date.toISOString().split('T')[0]) || 0,
  }));
};

export const getPurchasedCoursesStats = async (): Promise<StatsChartData[]> => {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const purchases = await prisma.coursePurchase.groupBy({
    by: ['createdAt'],
    where: {
      createdAt: {
        gte: sevenDaysAgo,
      },
    },
    _count: {
      _all: true,
    },
    orderBy: {
      createdAt: 'asc',
    },
  });

  const lastSevenDays = getLastSevenDays();

  const purchasesCounts = new Map<string, number>();

  purchases.forEach(purchase => {
    const date = purchase.createdAt.toISOString().split('T')[0];

    const currentCount = purchasesCounts.get(date) || 0;

    purchasesCounts.set(date, currentCount + purchase._count._all);
  });
  /*
  const purchasesCounts = new Map(
    purchases.map(purchase => [
      purchase.createdAt.toISOString().split('T')[0],
      purchase._count._all,
    ]),
  );
  */
  console.log('purchasesCounts: ', purchasesCounts);

  return lastSevenDays.map(date => ({
    date,
    count: purchasesCounts.get(date.toISOString().split('T')[0]) || 0,
  }));
};
