import { Component, Input, input } from '@angular/core';


@Component({
  selector: 'app-display',
  standalone: false,
  templateUrl: './display.html',
  styleUrl: './display.css',
})
export class Display {
  @Input() valor: string = "";
  
  get fonteDisplay(): string {
  const tamanho = this.valor.length;
  if (tamanho > 15) return '0.9rem';
  if (tamanho > 10) return '1.4rem';
  return '2rem';
}
}
