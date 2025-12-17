import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Regiter } from './regiter';

describe('Regiter', () => {
  let component: Regiter;
  let fixture: ComponentFixture<Regiter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Regiter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Regiter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
