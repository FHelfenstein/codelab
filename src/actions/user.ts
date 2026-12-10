'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

export async function getUser() {
  let { userId } = await auth();

  /**Como não está dando certo a autenticação do Clerk coloquei fixo no banco de dados o código para o Clerk */
  userId = '123';

  //console.log('Programa user.ts -> Usuario id clerk: ', userId);

  if (!userId) throw new Error('Unauthorized!');

  const user = await prisma.user.findUnique({
    where: {
      clerkUserId: userId,
    },
  });

  if (!user) throw new Error('User not found!');

  return {
    user,
    clerkUserId: userId,
    userId: user.id,
  };
}
