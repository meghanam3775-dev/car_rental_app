import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewEncapsulationComp} from './view-encapsulation-comp';

describe('ViewEncapsulationComp', () => {
  let component: ViewEncapsulationComp;
  let fixture: ComponentFixture<ViewEncapsulationComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewEncapsulationComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewEncapsulationComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
