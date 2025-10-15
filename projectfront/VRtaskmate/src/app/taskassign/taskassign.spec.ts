import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Taskassign } from './taskassign';

describe('Taskassign', () => {
  let component: Taskassign;
  let fixture: ComponentFixture<Taskassign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Taskassign]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Taskassign);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
