import { Component, Input, OnChanges } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Tasks } from '../../todo/todo';

@Component({
  selector: 'app-update-form',
  standalone: false,
  templateUrl: './update-form.html',
})
export class UpdateForm implements OnChanges {
  @Input() tasks!: Tasks[];
  @Input() id!: number;

  updateForm!: FormGroup;

  ngOnChanges() {
    this.updateForm = new FormGroup({
      name: new FormControl<string>('', { nonNullable: true }),
      status: new FormControl<boolean>(false, { nonNullable: true }),
    });
    console.log('started');

    this.fillForm();
  }

  fillForm() {
    const task = this.tasks.find((t) => t.id === this.id);

    if (!task) return;

    this.updateForm.patchValue({
      name: task.name,
      status: task.status,
    });
  }

  onUpdate() {
    const task = this.tasks.find((t) => t.id === this.id);

    if (!task) return;

    task.name = this.updateForm.value.name!;
    task.status = this.updateForm.value.status!;
  }
}
