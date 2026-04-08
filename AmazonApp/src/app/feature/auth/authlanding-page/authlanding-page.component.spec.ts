import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthlandingPageComponent } from './authlanding-page.component';

describe('AuthlandingPageComponent', () => {
  let component: AuthlandingPageComponent;
  let fixture: ComponentFixture<AuthlandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthlandingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthlandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
