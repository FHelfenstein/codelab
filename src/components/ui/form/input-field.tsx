import { FormField } from './field';
import { Input } from '../input';

type InputFieldProps = React.ComponentProps<typeof FormField> &
  React.ComponentProps<typeof Input>;

export const InputField = ({ name, className, ...props }: InputFieldProps) => {
  return (
    <FormField name={name} className={className} {...props}>
      {({ field }) => <Input {...field} {...props} />}
    </FormField>
  );
};
