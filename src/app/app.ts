import { Component } from '@angular/core';
import { UserListComponent } from './features/users/components/user-list/user-list';

/**
 * App — Componente raiz da aplicação.
 *
 * Renderiza diretamente o UserListComponent.
 * Não usa RouterOutlet pois a aplicação tem uma única view principal.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserListComponent],
  template: `<app-user-list></app-user-list>`,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #eeeeee;
    }
  `],
})
export class App {}
