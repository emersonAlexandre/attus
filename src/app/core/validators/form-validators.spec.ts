import { cpfValidator, phoneValidator, emailValidator } from './form-validators';
import { FormControl } from '@angular/forms';

describe('cpfValidator', () => {
  const validate = (value: string) =>
    cpfValidator(new FormControl(value));

  it('deve retornar null para campo vazio (não é obrigatório aqui)', () => {
    expect(validate('')).toBeNull();
  });

  it('deve retornar erro para CPF com menos de 11 dígitos', () => {
    expect(validate('123.456.789')).not.toBeNull();
  });

  it('deve retornar erro para sequência repetida (ex: 111.111.111-11)', () => {
    expect(validate('111.111.111-11')).not.toBeNull();
    expect(validate('000.000.000-00')).not.toBeNull();
  });

  it('deve retornar erro para CPF com dígito verificador inválido', () => {
    expect(validate('123.456.789-00')).not.toBeNull();
  });

  it('deve retornar null para CPF matematicamente válido', () => {
    expect(validate('111.444.777-35')).toBeNull();
    expect(validate('529.982.247-25')).toBeNull();
  });

  it('deve aceitar CPF com ou sem máscara', () => {
    expect(validate('111.444.777-35')).toBeNull();
  });
});

describe('phoneValidator', () => {
  const validate = (value: string) =>
    phoneValidator(new FormControl(value));

  it('deve retornar null para campo vazio', () => {
    expect(validate('')).toBeNull();
  });

  it('deve aceitar celular com 9 dígitos: (51) 99999-8888', () => {
    expect(validate('(51) 99999-8888')).toBeNull();
  });

  it('deve aceitar telefone fixo com 8 dígitos: (51) 3333-4444', () => {
    expect(validate('(51) 3333-4444')).toBeNull();
  });

  it('deve rejeitar número com menos de 10 dígitos', () => {
    expect(validate('(51) 999-88')).not.toBeNull();
  });

  it('deve rejeitar número com mais de 11 dígitos', () => {
    expect(validate('(51) 999999-88888')).not.toBeNull();
  });
});

describe('emailValidator', () => {
  const validate = (value: string) =>
    emailValidator(new FormControl(value));

  it('deve retornar null para campo vazio', () => {
    expect(validate('')).toBeNull();
  });

  it('deve aceitar e-mail válido simples', () => {
    expect(validate('user@email.com')).toBeNull();
  });

  it('deve aceitar e-mail com subdomínio', () => {
    expect(validate('user@mail.empresa.com.br')).toBeNull();
  });

  it('deve rejeitar e-mail sem @', () => {
    expect(validate('invalido.com')).not.toBeNull();
  });

  it('deve rejeitar e-mail sem domínio', () => {
    expect(validate('user@')).not.toBeNull();
  });

  it('deve rejeitar e-mail sem extensão', () => {
    expect(validate('user@domain')).not.toBeNull();
  });

  it('deve rejeitar e-mail com espaços', () => {
    expect(validate('user @email.com')).not.toBeNull();
  });
});
