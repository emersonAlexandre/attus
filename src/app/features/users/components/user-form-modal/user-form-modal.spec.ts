import { TestBed } from '@angular/core/testing';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
// import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { UserFormModalComponent } from './user-form-modal';
import { UserService } from '../../../../core/services/user.service';
import { of } from 'rxjs';

describe('UserFormModalComponent', () => {
  let component: UserFormModalComponent;
  const mockDialogRef = {
    close: vi.fn(),
  };

  const mockUserService = {
    addUser: vi.fn().mockReturnValue(of({ id: 'new-id', name: 'Teste' })),
    updateUser: vi.fn().mockReturnValue(of({ id: '1', name: 'Atualizado' })),
  };

  function createComponent(dialogData = {}) {
    TestBed.configureTestingModule({
      imports: [UserFormModalComponent],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: dialogData },
        { provide: UserService, useValue: mockUserService },
      ],
    });
    const fixture = TestBed.createComponent(UserFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    return fixture;
  }

  describe('Modo criação', () => {
    beforeEach(() => createComponent({}));

    it('deve inicializar o formulário vazio', () => {
      expect(component.form.get('email')?.value).toBe('');
      expect(component.form.get('name')?.value).toBe('');
      expect(component.form.get('cpf')?.value).toBe('');
    });

    it('deve ter phoneType padrão como CELULAR', () => {
      expect(component.form.get('phoneType')?.value).toBe('CELULAR');
    });

    it('isEditMode deve ser false', () => {
      expect(component.isEditMode).toBe(false);
    });

    it('formulário deve ser inválido com campos vazios', () => {
      expect(component.form.invalid).toBe(true);
    });

    it('deve chamar addUser ao submeter formulário válido', () => {
      component.form.setValue({
        email: 'teste@email.com',
        name: 'Teste Silva',
        cpf: '529.982.247-25',
        phone: '(51) 99999-1234',
        phoneType: 'CELULAR',
      });
      component.onSubmit();
      expect(mockUserService.addUser).toHaveBeenCalled();
    });

    it('não deve chamar addUser se formulário inválido', () => {
      mockUserService.addUser.mockClear();
      component.onSubmit();
      expect(mockUserService.addUser).not.toHaveBeenCalled();
    });

    it('deve fechar o modal ao cancelar', () => {
      component.onCancel();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });

  describe('Modo edição', () => {
    const existingUser = {
      id: '1',
      name: 'Giana Sandrini',
      email: 'giana@email.com',
      cpf: '529.982.247-25',
      phone: '(51) 99999-0001',
      phoneType: 'CELULAR' as const,
    };

    beforeEach(() => createComponent({ user: existingUser }));

    it('isEditMode deve ser true', () => {
      expect(component.isEditMode).toBe(true);
    });

    it('deve preencher o formulário com dados do usuário', () => {
      expect(component.form.get('name')?.value).toBe('Giana Sandrini');
      expect(component.form.get('email')?.value).toBe('giana@email.com');
    });

    it('deve chamar updateUser ao submeter', () => {
      component.onSubmit();
      expect(mockUserService.updateUser).toHaveBeenCalled();
    });
  });

  describe('Validações', () => {
    beforeEach(() => createComponent({}));

    it('deve exibir erro de e-mail inválido', () => {
      const emailControl = component.form.get('email')!;
      emailControl.setValue('invalido');
      emailControl.markAsTouched();
      expect(emailControl.invalid).toBe(true);
      expect(component.getErrorMessage('email')).toBeTruthy();
    });

    it('deve aceitar e-mail válido', () => {
      component.form.get('email')?.setValue('valido@email.com');
      expect(component.form.get('email')?.valid).toBe(true);
    });

    it('deve exibir erro de CPF inválido', () => {
      const cpfControl = component.form.get('cpf')!;
      cpfControl.setValue('111.111.111-11');
      cpfControl.markAsTouched();
      expect(cpfControl.invalid).toBe(true);
    });

    it('deve aceitar CPF válido', () => {
      component.form.get('cpf')?.setValue('529.982.247-25');
      expect(component.form.get('cpf')?.valid).toBe(true);
    });

    it('deve exibir erro de nome muito curto', () => {
      component.form.get('name')?.setValue('AB');
      component.form.get('name')?.markAsTouched();
      expect(component.form.get('name')?.invalid).toBe(true);
    });

    it('deve retornar mensagem "Campo obrigatório" para campo vazio tocado', () => {
      component.form.get('email')?.markAsTouched();
      expect(component.getErrorMessage('email')).toBe('Campo obrigatório');
    });
  });

  describe('Máscaras de input', () => {
    beforeEach(() => createComponent({}));

    it('onCpfInput deve formatar CPF corretamente', () => {
      const input = { value: '52998224725' } as HTMLInputElement;
      const event = { target: input } as unknown as Event;
      component.onCpfInput(event);
      expect(input.value).toBe('529.982.247-25');
    });

    it('onPhoneInput deve formatar celular com 9 dígitos', () => {
      const input = { value: '51999991234' } as HTMLInputElement;
      const event = { target: input } as unknown as Event;
      component.onPhoneInput(event);
      expect(input.value).toBe('(51) 99999-1234');
    });

    it('onPhoneInput deve formatar telefone fixo com 8 dígitos', () => {
      const input = { value: '5133334444' } as HTMLInputElement;
      const event = { target: input } as unknown as Event;
      component.onPhoneInput(event);
      expect(input.value).toBe('(51) 3333-4444');
    });
  });
});
