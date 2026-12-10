import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import { cn } from '@/lib/utils';
import { ClerkProvider } from '@clerk/nextjs';
import { setDefaultOptions } from 'date-fns';
import { ptBR as dateFnsPtBR } from 'date-fns/locale';
import { ptBR } from '@clerk/localizations';

setDefaultOptions({ locale: dateFnsPtBR });

import '@/styles/globals.css';
import '@/styles/clerk.css';
import { ClientProviders } from '@/components/shared/client-provider';
import { ToastifyContainer } from '@/components/shared/Toastify';

const nunito = Nunito({
  variable: '--font-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    template: '%s | CodeLab',
    default: 'CodeLab',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: 'hsl(160 100% 37%)',
        },
      }}
      localization={ptBR}
    >
      <html lang='pt-BR' suppressHydrationWarning>
        <body className={cn(nunito.variable, 'antialiased font-sans dark')}>
          <ClientProviders>{children}</ClientProviders>
          <ToastifyContainer />
        </body>
      </html>
    </ClerkProvider>
  );
}
