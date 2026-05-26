import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

/**
 * Configuração global da aplicação.
 *
 * - provideAnimationsAsync: habilita animações do Angular Material de forma lazy
 * - provideHttpClient: disponibiliza HttpClient para injeção (necessário para Material e APIs futuras)
 * - provideRouter: habilita sistema de rotas
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAnimationsAsync(),
    provideHttpClient(),
  ],
};
