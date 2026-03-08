import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsyncTodo } from './async-todo';

describe('AsyncTodo', () => {
  let component: AsyncTodo;
  let fixture: ComponentFixture<AsyncTodo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AsyncTodo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsyncTodo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
