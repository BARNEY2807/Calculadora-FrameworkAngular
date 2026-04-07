# 🧮 Calculadora Angular - Prática e Arquitetura

[![Angular](https://img.shields.io/badge/Angular-17+-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Vitest-Test_Runner-729B1B?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)

Este projeto foi desenvolvido com o objetivo principal de consolidar o aprendizado no framework **Angular**, explorando desde a componentização até o gerenciamento de estados e lógica de strings.

## 🎯 Objetivos de Aprendizado

O foco central não foi apenas criar uma ferramenta funcional, mas sim aplicar conceitos de engenharia de software no ecossistema Angular:

- **Clean Code:** Escrita de código legível, modular e de fácil manutenção.
- **Arquitetura Consistente:** Respeito à hierarquia de componentes, garantindo que a comunicação entre pai e filho (`@Input` e `@Output`) fosse feita de forma clara.
- **Novos Métodos:** Experimentação com comandos e métodos do Angular/TypeScript que eu ainda não havia dominado.

## 🧠 Desafios de Desenvolvimento

### 1. Manipulação de Strings e Lógica Matemática

Um dos maiores desafios foi desenvolver funções que tratam a "expressão" como string para realizar cálculos dinâmicos. Foi necessário criar lógicas para:

- **Inversão de sinal:** Manipular a string atual para alternar entre valores positivos e negativos.
- **Cálculo de Porcentagem:** Desmembrar a string, identificar os operandos e aplicar a regra de porcentagem antes da execução da operação final.

### 2. Arquitetura e Hierarquia

A aplicação foi dividida em componentes menores e especializados seguindo o padrão **Smart & Dumb Components**:

- **Componentes de UI (Dumb):** `Display`, `Button` e `Keyboard`, focados apenas em apresentação e emissão de eventos.
- **Componente de Lógica (Smart):** `Calculadora`, responsável por centralizar o estado e processar os cálculos.

### 3. Integração com Vitest

Embora o sistema não tenha sido originalmente planejado para o Vitest, implementei uma suíte de testes unitários para validar a robustez das funções de cálculo e garantir que futuras refatorações não quebrem a lógica do sistema.

## 🛠️ Como Executar o Projeto

### Pré-requisitos

- **Node.js** (versão 18 ou superior)
- **npm** (gerenciador de pacotes)
- **Angular CLI** (`npm install -g @angular/cli`)

### Instalação

1. **Clone o repositório:**

```
Bash
git clone [https://github.com/BARNEY2807/Calculadora-FrameworkAngular.git]https://github.com/BARNEY2807/Calculadora-FrameworkAngular.git)
```

2. **Navegue até a pasta do projeto:**

```
Bash
cd FRONTEND/Calculadora
```

3. **instale as dependências necessárias:**

```
Bash
npm install
```

4. **Executando a Aplicação**
   _Para rodar o servidor de desenvolvimento e ver a calculadora no navegador:_

```
Bash
ng serve
```

5. **Após o comando**
   acesse: http://localhost:4200

6. **Executando os Testes**
   _Para validar a lógica do projeto através da suíte de testes unitários (Vitest):_

```
Bash
npx vitest
```

**Desenvolvido por BARNEY2807 como parte da jornada de aprendizado em desenvolvimento Front-End.**
