'use client';

import { cn } from '@/lib/utils';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

type BackButtonProps = React.ComponentProps<'button'>;

export const BackButton = ({ className, ...props }: BackButtonProps) => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <button
      {...props}
      type='button'
      className={cn(
        'flex flex-row items-center gap-2 sm:text-sm text-muted-foreground hover:text-primary transition-all max-w-max ',
        className,
      )}
      onClick={handleBack}
    >
      <ArrowLeft size={16} className='shrink-0' />
      Voltar
    </button>
  );
};
