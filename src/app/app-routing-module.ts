import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AsyncTodo } from './async-todo/async-todo';
import { Todo } from './todo/todo';

const routes: Routes = [
  { path: 'todo-async', component: AsyncTodo },
  { path: 'todo', component: Todo },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
