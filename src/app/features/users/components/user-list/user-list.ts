import {
  Component,
  OnInit,
  inject,
  signal,
  computed,
  DestroyRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  debounceTime,
  switchMap,
  catchError,
  distinctUntilChanged,
  combineLatest,
  startWith,
  of,
  BehaviorSubject,
} from 'rxjs';
import { map } from 'rxjs/operators';

import { UserService } from '../../../../core/services/user.service';
import { User } from '../../models/user.model';
import {
  UserFormModalComponent,
  UserFormModalData,
} from '../user-form-modal/user-form-modal';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatPaginatorModule,
    MatSnackBarModule,
    MatTooltipModule,
  ],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserListComponent implements OnInit {
  private readonly userService = inject(UserService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);
  readonly displayedUsers = signal<User[]>([]);
  readonly totalFiltered = signal(0);
  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly hasUsers = computed(() => this.displayedUsers().length > 0);
  readonly searchControl = new FormControl('');

  readonly currentPage = signal(0);
  readonly pageSize = signal(5);
  readonly pageSizeOptions = [5, 10, 25];

  private readonly _refresh$ = new BehaviorSubject<void>(undefined);

  ngOnInit(): void {
    this._setupSearchStream();
  }

  private _setupSearchStream(): void {
    const search$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged()
    );
    combineLatest([search$, this._refresh$])
      .pipe(
        map(([term]) => term ?? ''),
        switchMap((term) => {
          this.isLoading.set(true);
          this.errorMessage.set(null);

          return this.userService.searchUsers(term).pipe(
            catchError((err) => {
              this.errorMessage.set(
                'Erro ao carregar usuários. Tente novamente.'
              );
              console.error('Erro na busca:', err);
              return of([]);
            })
          );
        }),

        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((users) => {
        this.isLoading.set(false);
        this.totalFiltered.set(users.length);
        this._applyPagination(users);
      });
  }

  private _applyPagination(users: User[]): void {
    const start = this.currentPage() * this.pageSize();
    const end = start + this.pageSize();
    this.displayedUsers.set(users.slice(start, end));
  }

  onPageChange(event: PageEvent): void {
    this.currentPage.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this._refresh$.next();
  }

  openCreateModal(): void {
    const dialogRef = this.dialog.open<
      UserFormModalComponent,
      UserFormModalData,
      User
    >(UserFormModalComponent, {
      data: {},
      panelClass: 'user-dialog',
    });

    dialogRef.afterClosed().subscribe((savedUser) => {
      if (savedUser) {
        this._refresh$.next();
        this._showSnackBar(`Usuário "${savedUser.name}" cadastrado com sucesso!`);
      }
    });
  }

  openEditModal(user: User): void {
    const dialogRef = this.dialog.open<
      UserFormModalComponent,
      UserFormModalData,
      User
    >(UserFormModalComponent, {
      data: { user },
      panelClass: 'user-dialog',
    });

    dialogRef.afterClosed().subscribe((savedUser) => {
      if (savedUser) {
        this._refresh$.next();
        this._showSnackBar(`Usuário "${savedUser.name}" atualizado com sucesso!`);
      }
    });
  }

  retry(): void {
    this.errorMessage.set(null);
    this._refresh$.next();
  }

  private _showSnackBar(message: string): void {
    this.snackBar.open(message, 'OK', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
    });
  }
}
