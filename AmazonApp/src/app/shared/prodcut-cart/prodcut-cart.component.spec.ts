import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdcutCartComponent } from './prodcut-cart.component';

describe('ProdcutCartComponent', () => {
  let component: ProdcutCartComponent;
  let fixture: ComponentFixture<ProdcutCartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdcutCartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdcutCartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
