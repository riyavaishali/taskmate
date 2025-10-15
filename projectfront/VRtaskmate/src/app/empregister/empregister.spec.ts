import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Empregister } from './empregister';

describe('Empregister', () => {
  let component: Empregister;
  let fixture: ComponentFixture<Empregister>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Empregister]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Empregister);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
