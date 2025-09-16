import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdvancedDemo } from './advanced-demo';

describe('AdvancedDemo', () => {
  let component: AdvancedDemo;
  let fixture: ComponentFixture<AdvancedDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdvancedDemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdvancedDemo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
