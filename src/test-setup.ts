/**
 * Setup global para testes com Angular + Vitest.
 *
 * Este arquivo é executado antes de cada suite de testes.
 * Inicializa o ambiente de testes do Angular com jsdom.
 */
import 'zone.js';
import 'zone.js/testing';
import '@angular/compiler';
import { getTestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';

getTestBed().initTestEnvironment(
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting()
);
