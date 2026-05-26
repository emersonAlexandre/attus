import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserService);
  });

  it('deve retornar a lista de usuários mockados', async () => {
    const users = await firstValueFrom(service.getUsers());
    expect(users).toBeDefined();
    expect(users.length).toBeGreaterThan(0);
  });

  it('deve retornar usuários com os campos corretos', async () => {
    const users = await firstValueFrom(service.getUsers());
    const first = users[0];
    expect(first).toHaveProperty('id');
    expect(first).toHaveProperty('name');
    expect(first).toHaveProperty('email');
    expect(first).toHaveProperty('cpf');
    expect(first).toHaveProperty('phone');
    expect(first).toHaveProperty('phoneType');
  });

  it('deve retornar todos os usuários com busca vazia', async () => {
    const all = await firstValueFrom(service.getUsers());
    const result = await firstValueFrom(service.searchUsers(''));
    expect(result.length).toBe(all.length);
  });

  it('deve filtrar usuários por nome (case insensitive)', async () => {
    const result = await firstValueFrom(service.searchUsers('giana'));
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].name.toLowerCase()).toContain('giana');
  });

  it('deve filtrar usuários por e-mail', async () => {
    const result = await firstValueFrom(service.searchUsers('attornatus'));
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].email).toContain('attornatus');
  });

  it('deve retornar array vazio quando nenhum usuário corresponde à busca', async () => {
    const result = await firstValueFrom(service.searchUsers('zzznaoexiste'));
    expect(result.length).toBe(0);
  });

  it('deve adicionar um novo usuário', async () => {
    const before = await firstValueFrom(service.getUsers());
    const newUser = {
      name: 'Teste Silva',
      email: 'teste@email.com',
      cpf: '111.444.777-35',
      phone: '(11) 99999-1234',
      phoneType: 'CELULAR' as const,
    };
    const added = await firstValueFrom(service.addUser(newUser));
    const after = await firstValueFrom(service.getUsers());

    expect(added.id).toBeDefined();
    expect(added.name).toBe('Teste Silva');
    expect(after.length).toBe(before.length + 1);
  });

  it('deve gerar IDs únicos para cada usuário adicionado', async () => {
    const user = {
      name: 'A',
      email: 'a@a.com',
      cpf: '000.000.000-00',
      phone: '(00) 00000-0000',
      phoneType: 'CELULAR' as const,
    };
    const u1 = await firstValueFrom(service.addUser(user));
    const u2 = await firstValueFrom(service.addUser(user));
    expect(u1.id).not.toBe(u2.id);
  });

  it('deve atualizar um usuário existente', async () => {
    const users = await firstValueFrom(service.getUsers());
    const target = users[0];
    const updated = await firstValueFrom(
      service.updateUser({ ...target, name: 'Nome Atualizado' })
    );
    expect(updated.name).toBe('Nome Atualizado');

    const afterUpdate = await firstValueFrom(service.getUsers());
    const found = afterUpdate.find((u) => u.id === target.id);
    expect(found?.name).toBe('Nome Atualizado');
  });

  it('deve lançar erro ao tentar atualizar usuário inexistente', async () => {
    const fakeUser = {
      id: 'nao-existe',
      name: 'X',
      email: 'x@x.com',
      cpf: '000.000.000-00',
      phone: '(00) 00000-0000',
      phoneType: 'CELULAR' as const,
    };
    await expect(firstValueFrom(service.updateUser(fakeUser))).rejects.toThrow();
  });

  it('deve atualizar Signal users após adicionar', async () => {
    const before = service.totalUsers();
    await firstValueFrom(
      service.addUser({
        name: 'Signal Test',
        email: 's@s.com',
        cpf: '000.000.000-00',
        phone: '(00) 00000-0000',
        phoneType: 'CELULAR',
      })
    );
    expect(service.totalUsers()).toBe(before + 1);
  });
});
