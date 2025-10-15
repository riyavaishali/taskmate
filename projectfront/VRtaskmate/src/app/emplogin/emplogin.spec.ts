import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Emplogin } from './emplogin';

describe('Emplogin', () => {
  let component: Emplogin;
  let fixture: ComponentFixture<Emplogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Emplogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Emplogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
