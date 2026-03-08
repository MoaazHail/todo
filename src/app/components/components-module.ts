import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddForm } from './add-form/add-form';
import { UpdateForm } from './update-form/update-form';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [AddForm, UpdateForm],
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  exports: [AddForm, UpdateForm],
})
export class ComponentsModule {}
