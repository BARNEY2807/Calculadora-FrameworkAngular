import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { Display } from './display';

describe('Display Component', () => {
  let component: Display;
  let fixture: ComponentFixture<Display>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Display]
    })
    .overrideComponent(Display, {
      set: { 
        templateUrl: '', 
        template: '<div [style.fontSize]="fonteDisplay">{{valor}}</div>', 
        styleUrl: '', styles: [] 
      }
    })
    .compileComponents();

    fixture = TestBed.createComponent(Display);
    component = fixture.componentInstance;
  });

  it('deve retornar fonte grande para valores curtos', () => {
    component.valor = '123';
    expect(component.fonteDisplay).toBe('2rem');
  });

  it('deve diminuir a fonte para valores muito longos', () => {
    component.valor = '1234567890123456'; // 16 caracteres
    expect(component.fonteDisplay).toBe('0.9rem');
  });
});