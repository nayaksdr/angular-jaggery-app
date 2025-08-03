import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaborFormComponent } from './labor-form.component';

describe('LaborFormComponent', () => {
  let component: LaborFormComponent;
  let fixture: ComponentFixture<LaborFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaborFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LaborFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
