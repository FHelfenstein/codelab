'use client';

import 'react-credit-cards-2/dist/es/styles-compiled.css';

import { Dialog } from '@/components/ui/dialog';
import PixIcon from '@/app/assets/pix.svg';
import { ArrowRight, CreditCard } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from 'cn';
import { CreditCardForm } from './credit-card';
import { PixForm } from './pix';
import { useUser } from '@clerk/nextjs';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface CheckoutDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  course: Course;
}

const paymentMethods = [
  {
    label: 'Pix',
    value: 'PIX' as const,
    icon: PixIcon,
  },
  {
    label: 'Cartão de crédito',
    value: 'CREDIT CARD' as const,
    icon: CreditCard,
  },
];

export const CheckoutDialog = ({
  open,
  setOpen,
  course,
}: CheckoutDialogProps) => {
  const { user } = useUser();

  const pathname = usePathname();
  const router = useRouter();

  const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'CREDIT CARD'>(
    'PIX',
  );
  const [step, setStep] = useState(1);

  const handleContinue = () => {
    if (!user) {
      toast.info('Faça login ou crie uma conta para prosseguir com a compra');
      router.push(`/auth/sign-in?redirect_url=${pathname}?checkout=true`);
      return;
    }
    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      setOpen={setOpen}
      height='95vh'
      title='Concluir Compra'
      preventOutsideClick
      content={
        <div className='pt-4'>
          {step === 1 && (
            <div className='flex flex-col'>
              <h2 className='mb-3'>Métodos de pagamento</h2>

              <div className='grid sm:grid-cols-2 gap-4'>
                {paymentMethods.map(method => (
                  <Button
                    key={method.value}
                    variant='outline'
                    onClick={() => setPaymentMethod(method.value)}
                    className={cn(
                      'h-auto w-full flex items-center p-4 justify-center gap-3 rounded-xl text-lg font-semibold disabled:opacity-50',
                      paymentMethod === method.value &&
                        '!bg-primary/10 text-primary !border-primary hover:text-primary',
                    )}
                  >
                    <method.icon className='w-6 min-w-6 h-6 min-h-6' />
                    {method.label}
                  </Button>
                ))}
              </div>

              <Button className='ml-auto mt-6' onClick={handleContinue}>
                Continuar
                <ArrowRight />
              </Button>
            </div>
          )}

          {step === 2 && paymentMethod === 'CREDIT CARD' && (
            <CreditCardForm
              onBack={handleBack}
              onClose={handleClose}
              course={course}
            />
          )}

          {step === 2 && paymentMethod === 'PIX' && (
            <PixForm
              onBack={handleBack}
              course={course}
              onClose={handleClose}
            />
          )}
        </div>
      }
    />
  );
};
