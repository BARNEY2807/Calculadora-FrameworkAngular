import { TestBed, ComponentFixture } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { Keyboard } from './keyboard';
import { Button } from '../button/button';

describe('Keyboard Component', () => {
  let component: Keyboard;
  let fixture: ComponentFixture<Keyboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Keyboard, Button]
    })
    .overrideComponent(Keyboard, {
      set: { 
        templateUrl: '', 
        template: '<div><app-button *ngFor="let b of botoes" [valor]="b"></app-button></div>', 
        styleUrl: '', styles: [] 
      }
    })
    .overrideComponent(Button, {
      set: { templateUrl: '', template: '', styleUrl: '', styles: [] }
    })
    .compileComponents();

    fixture = TestBed.createComponent(Keyboard);
    component = fixture.componentInstance;
  });

  it('deve ter todos os botões da calculadora definidos', () => {
    expect(component.botoes).toContain('AC');
    expect(component.botoes).toContain('=');
    expect(component.botoes.length).toBe(20);
  });
});