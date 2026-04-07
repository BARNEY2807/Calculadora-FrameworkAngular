import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { Calculadora } from './calculadora/calculadora';
import { Display } from './display/display';
import { Keyboard } from './keyboard/keyboard';
import { Button } from './button/button';

@NgModule({
  declarations: [App, Calculadora, Display, Keyboard, Button],
  imports: [BrowserModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
