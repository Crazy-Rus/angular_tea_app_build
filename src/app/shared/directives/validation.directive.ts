import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function textValidation(pattern: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const result = new RegExp(pattern).test(control.value);
    return !result ? { text: { value: control.value } } : null;
  };
}
