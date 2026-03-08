import { Component, Input } from '@angular/core';
import { Tasks } from '../../todo/todo';

@Component({
  selector: 'app-add-form',
  standalone: false,
  templateUrl: './add-form.html',
  styleUrl: './add-form.css',
})
export class AddForm {
  @Input() tasks!: Tasks[] | any;
  defaultValues: Tasks;

  constructor() {
    // Default Form Values
    this.defaultValues = {
      id: NaN,
      name: '',
      status: false,
    };
  }

  // Methods
  // Submit form
  onSubmitForm(form: any) {
    // Add New Task
    const newTask: Tasks = {
      id: this.tasks.at(-1)?.id ? this.tasks.at(-1)!.id + 1 : 1,
      name: form.value.task,
      status: form.value.status,
    };

    // Push New Task In Array Data
    this.tasks.push(newTask);

    // Reset Form Fields
    form.resetForm({
      name: '',
      status: false,
    });
  }
}
