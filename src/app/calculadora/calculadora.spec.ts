import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { Calculadora } from './calculadora';
import { Display } from '../display/display'; 
import { Keyboard } from '../keyboard/keyboard';
import { Button } from '../button/button';

describe('Calculadora Component', () => {
  let component: Calculadora;
  let fixture: ComponentFixture<Calculadora>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Calculadora, Display, Keyboard, Button]
    })
    .overrideComponent(Calculadora, {
      set: { templateUrl: '', template: '<div></div>', styleUrl: '', styles: [] }
    })
    .overrideComponent(Display, {
      set: { templateUrl: '', template: '<div></div>', styleUrl: '', styles: [] }
    })
    .overrideComponent(Keyboard, {
      set: { templateUrl: '', template: '<div></div>', styleUrl: '', styles: [] }
    })
    .overrideComponent(Button, {
      set: { templateUrl: '', template: '<button></button>', styleUrl: '', styles: [] }
    })
    .compileComponents();

    fixture = TestBed.createComponent(Calculadora);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve somar dois números corretamente', () => {
    component.receberKeyboard('2');
    component.receberKeyboard('+');
    component.receberKeyboard('3');
    component.calcular();
    expect(component.operacaoAtual).toBe('5');
  });

  it('deve limpar o display ao clicar em AC', () => {
    component.operacaoAtual = '123';
    component.receberKeyboard('AC');
    expect(component.operacaoAtual).toBe('');
  });

  it('deve calcular porcentagem corretamente (ex: 10 + 50%)', () => {
    component.operacaoAtual = '10+50%';
    component.calcular();

    expect(component.operacaoAtual).toBe('15');
  });

  it('deve tratar erro de divisão por zero ou sintaxe inválida', () => {
    component.operacaoAtual = '5÷0';
    component.calcular();
    expect(component.operacaoAtual).toBe('Infinity');
  });
});