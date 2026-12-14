import { FormField } from './field';
import { Input } from '../input';
import { InputMask } from '@react-input/mask';

type InputFieldProps = React.ComponentProps<typeof FormField> &
  React.ComponentProps<typeof Input> & {
    mask?: string;
  };

export const InputField = ({
  name,
  className,
  mask,
  ...props
}: InputFieldProps) => {
  return (
    <FormField name={name} className={className} {...props}>
      {({ field }) =>
        mask ? (
          <InputMask
            mask={mask}
            component={Input}
            replacement={{ _: /\d/ }}
            {...field}
            {...props}
          />
        ) : (
          <Input {...field} {...props} />
        )
      }
    </FormField>
  );
};
