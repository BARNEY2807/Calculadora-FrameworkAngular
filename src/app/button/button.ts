import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: false,
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  @Input() valor!: string;
  @Output() enviar = new EventEmitter<string>();
  Enviar_valor() {
    this.enviar.emit(this.valor);
  }
  isOperador(): boolean {
    return ['+', '-', 'x', '÷', '='].includes(this.valor);
  }
  isOperadorSuperior(): boolean {
    return ['⌫', 'AC', '%',].includes(this.valor);
  }
}
