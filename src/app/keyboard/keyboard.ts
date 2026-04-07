import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-keyboard',
  standalone: false,
  templateUrl: './keyboard.html',
  styleUrl: './keyboard.css',
})
export class Keyboard {
  @Output() valorClicado = new EventEmitter<string>();
  Recebe_valor(valor: string) {
    this.valorClicado.emit(valor);
  }
  botoes: string[] = [
    '⌫',
    'AC',
    '%',
    '÷',
    '7',
    '8',
    '9',
    'x',
    '4',
    '5',
    '6',
    '-',
    '1',
    '2',
    '3',
    '+',
    '+/-',
    '0',
    ',',
    '=',
  ];
}
