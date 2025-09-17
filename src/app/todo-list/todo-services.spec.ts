import { TestBed } from '@angular/core/testing';

import { TodoListServices } from './todo-services';

describe('TodoServices', () => {
  let service: TodoListServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodoListServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
