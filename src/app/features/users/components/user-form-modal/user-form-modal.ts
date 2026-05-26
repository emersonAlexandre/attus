import { Component, OnInit, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { User, PHONE_TYPE_OPTIONS } from '../../models/user.model';
import { cpfValidator, phoneValidator, emailValidator } from '../../../../core/validators/form-validators';
import { UserService } from '../../../../core/services/user.service';
import { finalize } from 'rxjs/operators';

export interface UserFormModalData {
  user?: User;
}

@Component({
  selector: 'app-user-form-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './user-form-modal.html',
  styleUrl: './user-form-modal.css',
})
export class UserFormModalComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly dialogRef = inject(MatDialogRef<UserFormModalComponent>);
  private readonly userService = inject(UserService);

  readonly data: UserFormModalData = inject(MAT_DIALOG_DATA);

  readonly phoneTypeOptions = PHONE_TYPE_OPTIONS;

  get isEditMode(): boolean {
    return !!this.data?.user;
  }

  isSaving = false;

  form!: FormGroup;

  ngOnInit(): void {
    this._buildForm();

    if (this.isEditMode && this.data.user) {
      this.form.patchValue(this.data.user);
    }
  }

  private _buildForm(): void {
    this.form = this.fb.group({
      email: [
        '',
        [Validators.required, emailValidator],
      ],
      name: [
        '',
        [Validators.required, Validators.minLength(3)],
      ],
      cpf: [
        '',
        [Validators.required, cpfValidator],
      ],
      phone: [
        '',
        [Validators.required, phoneValidator],
      ],
      phoneType: [
        'CELULAR',
        [Validators.required],
      ],
    });
  }

  onCpfInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    value = value
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    this.form.get('cpf')?.setValue(value, { emitEvent: false });
    input.value = value;
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length <= 10) {
      value = value
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{4})(\d)/, '$1-$2');
    } else {
      value = value
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2');
    }
    this.form.get('phone')?.setValue(value, { emitEvent: false });
    input.value = value;
  }

  getErrorMessage(fieldName: string): string {
    const control = this.form.get(fieldName);
    if (!control?.touched || !control.errors) return '';

    const errors = control.errors;

    if (errors['required']) return 'Campo obrigatório';
    if (errors['minlength']) return `Mínimo de ${errors['minlength'].requiredLength} caracteres`;
    if (errors['emailInvalid']) return 'Formato de e-mail inválido';
    if (errors['cpfInvalid']) return errors['cpfInvalid'];
    if (errors['phoneInvalid']) return 'Telefone inválido (ex: (51) 99999-8888)';

    return 'Campo inválido';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    const formValue = this.form.value;

    const operation$ = this.isEditMode
      ? this.userService.updateUser({ ...this.data.user!, ...formValue })
      : this.userService.addUser(formValue);

    operation$
      .pipe(finalize(() => (this.isSaving = false)))
      .subscribe({
        next: (user) => this.dialogRef.close(user),
        error: (err) => {
          console.error('Erro ao salvar usuário:', err);
        },
      });
  }
  onCancel(): void {
    this.dialogRef.close();
  }
}
