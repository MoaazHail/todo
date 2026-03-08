import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AsyncTodo } from './async-todo/async-todo';
import { Todo } from './todo/todo';
import { CoreModule } from './core/core-module';
import { ComponentsModule } from './components/components-module';

@NgModule({
  declarations: [App, AsyncTodo, Todo],
  imports: [BrowserModule, AppRoutingModule, CoreModule, ComponentsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
