import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Headlogin } from './headlogin';

describe('Headlogin', () => {
  let component: Headlogin;
  let fixture: ComponentFixture<Headlogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Headlogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Headlogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
