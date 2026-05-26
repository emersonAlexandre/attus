import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of, throwError } from 'rxjs';
import { UserListComponent } from './user-list';
import { UserService } from '../../../../core/services/user.service';

describe('UserListComponent', () => {
  const mockUsers = [
    {
      id: '1',
      name: 'Giana Sandrini',
      email: 'giana@email.com',
      cpf: '529.982.247-25',
      phone: '(51) 99999-0001',
      phoneType: 'CELULAR' as const,
    },
    {
      id: '2',
      name: 'Carlos Mendes',
      email: 'carlos@email.com',
      cpf: '111.444.777-35',
      phone: '(11) 98765-4321',
      phoneType: 'CELULAR' as const,
    },
  ];

  const mockUserService = {
    searchUsers: vi.fn().mockReturnValue(of(mockUsers)),
    getUsers: vi.fn().mockReturnValue(of(mockUsers)),
    addUser: vi.fn().mockReturnValue(of(mockUsers[0])),
    updateUser: vi.fn().mockReturnValue(of(mockUsers[0])),
  };

  const mockDialog = {
    open: vi.fn().mockReturnValue({
      afterClosed: () => of(null),
    }),
  };

  let fixture: any;
  let component: any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [UserListComponent],
      providers: [
        { provide: UserService, useValue: mockUserService },
      ],
    })
      .overrideProvider(MatDialog, { useValue: mockDialog });
    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve exibir usuários após carregamento', async () => {
    await new Promise((r) => setTimeout(r, 600));
    fixture.detectChanges();

    expect(component.hasUsers()).toBe(true);
    expect(component.displayedUsers().length).toBeGreaterThan(0);
  });

  it('deve iniciar com isLoading false após o carregamento inicial da busca', () => {
    expect(component.isLoading()).toBe(false);
  });

  it('deve exibir mensagem de erro quando o serviço falha', async () => {
    mockUserService.searchUsers.mockReturnValueOnce(
      throwError(() => new Error('Erro de rede'))
    );

    component.searchControl.setValue('err');
    await new Promise((r) => setTimeout(r, 600));
    fixture.detectChanges();

    expect(component.errorMessage()).not.toBeNull();
    expect(component.isLoading()).toBe(false);

    mockUserService.searchUsers.mockReturnValue(of(mockUsers));
  });

  it('retry() deve limpar o erro e recarregar', async () => {
    component.errorMessage.set('Erro de teste');
    component.retry();
    await new Promise((r) => setTimeout(r, 600));
    fixture.detectChanges();

    expect(component.errorMessage()).toBeNull();
  });

  it('deve exibir estado vazio quando busca não retorna resultados', async () => {
    mockUserService.searchUsers.mockReturnValueOnce(of([]));
    component.searchControl.setValue('empty');
    await new Promise((r) => setTimeout(r, 600));
    fixture.detectChanges();

    expect(component.hasUsers()).toBe(false);
    expect(component.displayedUsers().length).toBe(0);

    mockUserService.searchUsers.mockReturnValue(of(mockUsers));
  });

  it('searchControl deve iniciar com valor vazio', () => {
    expect(component.searchControl.value).toBe('');
  });

  it('deve chamar searchUsers ao alterar o campo de busca', async () => {
    mockUserService.searchUsers.mockClear();

    component.searchControl.setValue('giana');
    await new Promise((r) => setTimeout(r, 600));
    fixture.detectChanges();

    expect(mockUserService.searchUsers).toHaveBeenCalledWith('giana');
  });

  it('openCreateModal() deve abrir o dialog', () => {
    mockDialog.open.mockClear();
    component.openCreateModal();
    expect(mockDialog.open).toHaveBeenCalled();
  });

  it('openEditModal() deve abrir o dialog com dados do usuário', () => {
    mockDialog.open.mockClear();
    component.openEditModal(mockUsers[0]);
    expect(mockDialog.open).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ data: { user: mockUsers[0] } })
    );
  });

  it('deve ter pageSize padrão de 5', () => {
    expect(component.pageSize()).toBe(5);
  });

  it('onPageChange() deve atualizar currentPage e pageSize', async () => {
    component.onPageChange({ pageIndex: 1, pageSize: 10, length: 50 });
    await new Promise((r) => setTimeout(r, 600));
    fixture.detectChanges();

    expect(component.currentPage()).toBe(1);
    expect(component.pageSize()).toBe(10);
  });
});
