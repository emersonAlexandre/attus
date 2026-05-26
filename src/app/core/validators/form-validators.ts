import { AbstractControl, ValidationErrors } from '@angular/forms';

export function cpfValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;
  if (!value) return null;

  const cpf = value.replace(/[^\d]/g, '');

  if (cpf.length !== 11) {
    return { cpfInvalid: 'CPF deve ter 11 dígitos' };
  }

  if (/^(\d)\1{10}$/.test(cpf)) {
    return { cpfInvalid: 'CPF inválido' };
  }

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpf[i]) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf[9])) {
    return { cpfInvalid: 'CPF inválido' };
  }

  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cpf[i]) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf[10])) {
    return { cpfInvalid: 'CPF inválido' };
  }

  return null;
}

export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;
  if (!value) return null;

  const digits = value.replace(/\D/g, '');

  if (digits.length < 10 || digits.length > 11) {
    return { phoneInvalid: 'Telefone inválido' };
  }

  return null;
}

export function emailValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;
  if (!value) return null;

  const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(value)) {
    return { emailInvalid: 'E-mail inválido' };
  }

  return null;
}
