import { Injectable, signal, computed } from '@angular/core';
import { Observable, of, throwError, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User } from '../../features/users/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly _users = signal<User[]>(MOCK_USERS);
  private readonly _users$ = new BehaviorSubject<User[]>(MOCK_USERS);

  getUsers(): Observable<User[]> {
    return of(this._users()).pipe(delay(600));
  }

  searchUsers(term: string): Observable<User[]> {
    const normalizedTerm = term.trim().toLowerCase();
    const filtered = this._users().filter(
      (user) =>
        user.name.toLowerCase().includes(normalizedTerm) ||
        user.email.toLowerCase().includes(normalizedTerm)
    );

    return of(filtered).pipe(delay(400));
  }

  addUser(userData: Omit<User, 'id'>): Observable<User> {
    const newUser: User = {
      ...userData,
      id: this._generateId(),
    };

    const updated = [...this._users(), newUser];
    this._users.set(updated);
    this._users$.next(updated);

    return of(newUser).pipe(delay(300));
  }

  updateUser(user: User): Observable<User> {
    const currentUsers = this._users();
    const index = currentUsers.findIndex((u) => u.id === user.id);

    if (index === -1) {
      return throwError(() => new Error(`Usuário ${user.id} não encontrado`));
    }

    const updated = [
      ...currentUsers.slice(0, index),
      user,
      ...currentUsers.slice(index + 1),
    ];

    this._users.set(updated);
    this._users$.next(updated);

    return of(user).pipe(delay(300));
  }

  getUsers$(): Observable<User[]> {
    return this._users$.asObservable();
  }

  readonly users = computed(() => this._users());

  readonly totalUsers = computed(() => this._users().length);

  private _generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
}

const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Giana Sandrini',
    email: 'giana@attornatus.com.br',
    cpf: '123.456.789-09',
    phone: '(51) 99999-0001',
    phoneType: 'CELULAR',
  },
  {
    id: '2',
    name: 'Carlos Mendes',
    email: 'carlos.mendes@email.com',
    cpf: '987.654.321-00',
    phone: '(11) 98765-4321',
    phoneType: 'CELULAR',
  },
  {
    id: '3',
    name: 'Ana Beatriz Lima',
    email: 'ana.lima@empresa.com.br',
    cpf: '456.789.123-45',
    phone: '(21) 3333-4444',
    phoneType: 'COMERCIAL',
  },
  {
    id: '4',
    name: 'Roberto Fernandes',
    email: 'roberto.f@gmail.com',
    cpf: '321.654.987-12',
    phone: '(51) 3200-1234',
    phoneType: 'RESIDENCIAL',
  },
  {
    id: '5',
    name: 'Mariana Costa',
    email: 'mariana.costa@outlook.com',
    cpf: '741.852.963-00',
    phone: '(47) 99876-5432',
    phoneType: 'CELULAR',
  },
];
