import { Component } from '@angular/core';

@Component({
  selector: 'app-calculadora',
  standalone: false,
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
  operacaoAtual: string = '';
  readonly LIMITE_DISPLAY = 12;
  receberKeyboard(valor: string) {
    const ultimoCaracter = this.operacaoAtual.slice(-1);

    if (valor === 'AC') {
      this.limpar();
      return;
    }

    if (valor === '⌫' && this.operacaoAtual) {
      this.apagar();
      return;
    }

    if (valor === '=') {
      this.calcular();
      return;
    }

    if (valor === '+/-') {
      this.inverterSinal();
      return;
    }

    if (this.isOperador(valor) && (!this.operacaoAtual || this.isOperador(ultimoCaracter))) {
      return;
    }

    if (valor === ',') {
      console.log('passou');
      this.inverterVirgula();
      return;
    }

    if (this.operacaoAtual.length >= this.LIMITE_DISPLAY) {
      return;
    }
    this.operacaoAtual += valor;
  }

  limpar(): void {
    this.operacaoAtual = '';
  }

  apagar(): void {
    this.operacaoAtual = this.operacaoAtual.slice(0, -1);
    this.limparParenteses();
  }

  calcular(): void {
    const ultimoReal = this.operacaoAtual.trimEnd().slice(-1);
    if (ultimoReal === '%') {
      this.resolvePorc();
    }
    const ultimoAtualizado = this.operacaoAtual.slice(-1);
    if (this.isOperador(ultimoAtualizado) || !this.operacaoAtual) {
      return;
    }
    let trocaOperador = this.operacaoAtual;
    trocaOperador = trocaOperador.replace(/x/g, '*');
    trocaOperador = trocaOperador.replace(/÷/g, '/');
    trocaOperador = trocaOperador.replace(/,/g, '.');
    try {
      const resultado = new Function('return ' + trocaOperador)() as number;
      this.operacaoAtual = this.toDisplay(resultado);
    } catch {
      this.operacaoAtual = 'Erro';
    }
  }

  inverterSinal(): void {
    const { numero, inicioIndex } = this.encontrarUltimo();
    try {
      if (!numero || numero === '' || this.toFloat(numero) === 0) {
        return;
      }
    } catch {
      return;
    }
    const trechoOriginal = this.operacaoAtual.slice(inicioIndex);
    const eraNegativo = trechoOriginal.startsWith('(-');
    const numeroInvertido = eraNegativo ? numero : '(-' + numero + ')';
    this.operacaoAtual = this.operacaoAtual.slice(0, inicioIndex) + numeroInvertido;
  }

  inverterVirgula(): void {
    const { numero } = this.encontrarUltimo();
    if (numero.includes(',')) {
      return;
    }
    if (!numero) {
      this.operacaoAtual += '0';
    }
    this.operacaoAtual += ',';
  }

  isOperador(valor: string): boolean {
    return ['+', '-', 'x', '÷', '='].includes(valor);
  }

  encontrarUltimo(): { numero: string; inicioIndex: number } {
    for (let i = this.operacaoAtual.length - 1; i >= 0; i--) {
      if (this.isOperador(this.operacaoAtual[i])) {
        if (this.operacaoAtual[i] === '-') {
          const anterior = this.operacaoAtual[i - 1];
          if (anterior === '(' || anterior === undefined) {
            continue;
          }
        }
        return {
          numero: this.operacaoAtual.slice(i + 1).replace(/[()]/g, ''),
          inicioIndex: i + 1,
        };
      }
    }
    return {
      numero: this.operacaoAtual.replace(/[()]/g, ''),
      inicioIndex: 0,
    };
  }

  resolvePorc(): void {
    this.operacaoAtual = this.operacaoAtual.replace(/%$/, '');
    const { numero, inicioIndex } = this.encontrarUltimo();
    if (!numero) {
      return;
    }
    const valorNumerico = this.toFloat(numero);
    if (inicioIndex === 0) {
      this.operacaoAtual = this.toDisplay(valorNumerico / 100);
      return;
    }
    const operadorAnterior = this.operacaoAtual[inicioIndex - 1];
    const parteAnterior = this.operacaoAtual.slice(0, inicioIndex);
    if (operadorAnterior === 'x' || operadorAnterior === '÷') {
      const decimal = valorNumerico / 100;
      this.operacaoAtual = parteAnterior + this.toDisplay(decimal);
    } else if (operadorAnterior === '+' || operadorAnterior === '-') {
      const numeroAnterior = parteAnterior.slice(0, -1);
      const primeiroNumero = this.toFloat(numeroAnterior);
      const percentual = (primeiroNumero * valorNumerico) / 100;
      this.operacaoAtual = parteAnterior + this.toDisplay(percentual);
    }
  }

  toFloat(valor: string): number {
    const convertido = parseFloat(valor.replace(',', '.'));
    if (isNaN(convertido)) {
      throw new Error('Valor inválido');
    }
    return convertido;
  }

  limparParenteses(): void {
    const abre = (this.operacaoAtual.match(/\(/g) || []).length;
    const fecha = (this.operacaoAtual.match(/\)/g) || []).length;
    if (abre > fecha) {
      this.operacaoAtual = this.operacaoAtual.replace(/\(([^)]+)$/, '$1');
    } else if (fecha > abre) {
      this.operacaoAtual = this.operacaoAtual.replace(/\)$/, '');
    }
  }
  toDisplay(valor: number): string {
    const arredondado = parseFloat(valor.toFixed(4));
    return parseFloat(arredondado.toPrecision(10)).toString().replace(/\./g, ',');
  }
}
