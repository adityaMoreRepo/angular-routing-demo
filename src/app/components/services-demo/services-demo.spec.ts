import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicesDemo } from './services-demo';

describe('ServicesDemo', () => {
  let component: ServicesDemo;
  let fixture: ComponentFixture<ServicesDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicesDemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServicesDemo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
