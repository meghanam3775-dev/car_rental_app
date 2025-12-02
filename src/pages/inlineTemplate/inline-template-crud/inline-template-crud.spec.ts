import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InlineTemplateCRUD } from './inline-template-crud';

describe('InlineTemplateCRUD', () => {
  let component: InlineTemplateCRUD;
  let fixture: ComponentFixture<InlineTemplateCRUD>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InlineTemplateCRUD]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InlineTemplateCRUD);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
