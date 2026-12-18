import { validateLocale } from '@novu/shared';
import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export function IsValidLocale(validationOptions?: ValidationOptions) {
  return (object: any, propertyName: string) => {
    registerDecorator({
      name: 'isValidLocale',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: unknown, args: ValidationArguments) {
          const result = validateLocale(value, args.property);

          return result.isValid;
        },
        defaultMessage(args: ValidationArguments) {
          // With { each: true }, args.value is the whole array; report the first invalid item.
          const value = Array.isArray(args.value)
            ? args.value.find((item) => !validateLocale(item, args.property).isValid)
            : args.value;
          const result = validateLocale(value, args.property);

          return result.errorMessage || `${args.property} must be a valid locale code`;
        },
      },
    });
  };
}
