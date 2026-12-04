import { prisma } from '@/lib/prisma';
import { verifyWebhook } from '@clerk/nextjs/webhooks';
import { NextRequest, NextResponse } from 'next/server';

type ClerkWebhookEvent = Awaited<ReturnType<typeof verifyWebhook>>;

export async function POST(req: NextRequest) {
  // 1. Valida a assinatura do webhook
  let evt: ClerkWebhookEvent;

  try {
    evt = await verifyWebhook(req);
  } catch (error) {
    console.error('Error verifying Clerk webhook:', error);

    return NextResponse.json(
      { error: 'Webhook verification failed' },
      { status: 400 },
    );
  }

  // 2. Processa o evento
  try {
    let user: Awaited<ReturnType<typeof prisma.user.findUnique>> = null;

    switch (evt.type) {
      case 'user.created':
      case 'user.updated': {
        const data = evt.data;

        const { id: clerkUserId } = data;

        const primaryEmailId = data.primary_email_address_id;

        const email =
          data.email_addresses.find(address => address.id === primaryEmailId)
            ?.email_address ?? data.email_addresses[0]?.email_address;

        if (!email) {
          return NextResponse.json(
            { error: 'User email not found' },
            { status: 400 },
          );
        }

        user = await prisma.user.upsert({
          where: {
            clerkUserId,
          },
          update: {
            email,
            firstName: data.first_name ?? email.split('@')[0],
            lastName: data.last_name,
            imageUrl: data.image_url,
          },
          create: {
            clerkUserId,
            email,
            firstName: data.first_name ?? email.split('@')[0],
            lastName: data.last_name,
            imageUrl: data.image_url,
          },
        });

        break;
      }

      case 'user.deleted': {
        const { id: clerkUserId } = evt.data;

        user = await prisma.user.findUnique({
          where: {
            clerkUserId,
          },
        });

        if (!user) {
          return NextResponse.json(
            { error: 'User not found' },
            { status: 404 },
          );
        }

        user = await prisma.user.delete({
          where: {
            id: user.id,
          },
        });

        break;
      }

      default: {
        return NextResponse.json({
          message: 'Event ignored',
          type: evt.type,
        });
      }
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Error processing Clerk webhook:', error);

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 },
    );
  }
}
