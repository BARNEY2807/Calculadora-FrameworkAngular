import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Button } from './button';

describe('Button Component', () => {
  let component: Button;
  let fixture: ComponentFixture<Button>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Button]
    })
    .overrideComponent(Button, {
      set: { 
        templateUrl: '', 
        template: '<button (click)="Enviar_valor()">{{valor}}</button>', 
        styleUrl: '', styles: [] 
      }
    })
    .compileComponents();

    fixture = TestBed.createComponent(Button);
    component = fixture.componentInstance;
  });

  it('deve emitir o valor ao chamar Enviar_valor', () => {
    component.valor = '8';
    const spy = vi.spyOn(component.enviar, 'emit');
    
    component.Enviar_valor();
    expect(spy).toHaveBeenCalledWith('8');
  });

  it('deve identificar corretamente se é um operador', () => {
    component.valor = '+';
    expect(component.isOperador()).toBe(true);
    
    component.valor = '5';
    expect(component.isOperador()).toBe(false);
  });
});