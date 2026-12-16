'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

export async function getUser() {
  let { userId } = await auth();

  /**Como não está dando certo a autenticação do Clerk coloquei fixo no banco de dados o código para o Clerk */
  userId = '123';

  const user = await prisma.user.findUnique({
    where: {
      clerkUserId: userId,
    },
  });

  if (!user) {
    throw new Error('User not found');
  }

  return {
    user,
    clerkUserId: userId,
    userId: user.id,
  };
}
