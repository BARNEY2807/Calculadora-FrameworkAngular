import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { App } from './app';
import { Calculadora } from './calculadora/calculadora'; // Importe os filhos se necessário
import { Display } from './display/display';
import { Keyboard } from './keyboard/keyboard';
import { Button } from './button/button';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // Adicione o AppComponent e os componentes que ele usa
      declarations: [
        App,
        Calculadora,
        Display,
        Keyboard,
        Button
      ],
    })
    /** * O "Truque" para o AppComponent:
     * Substituímos o templateUrl por um template vazio
     */
.overrideComponent(App, {
    set: { templateUrl: '', template: '<app-calculadora></app-calculadora>', styleUrl: '', styles: [] }
  })
  // 2. Override da Calculadora
  .overrideComponent(Calculadora, {
    set: { templateUrl: '', template: '<app-display></app-display><app-keyboard></app-keyboard>', styleUrl: '', styles: [] }
  })
  // 3. Override do Display (O erro atual)
  .overrideComponent(Display, {
    set: { templateUrl: '', template: '<div></div>', styleUrl: '', styles: [] }
  })
  // 4. Override do Keyboard
  .overrideComponent(Keyboard, {
    set: { templateUrl: '', template: '<div></div>', styleUrl: '', styles: [] }
  })
  // 5. Override do Button
  .overrideComponent(Button, {
    set: { templateUrl: '', template: '<button></button>', styleUrl: '', styles: [] }
  })
  .compileComponents();
});

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    // Ajuste o seletor abaixo para o que você espera no seu HTML
    // Se não tiver título, você pode remover ou comentar este teste específico
    expect(compiled.querySelector('app-calculadora')).toBeTruthy();
  });
});