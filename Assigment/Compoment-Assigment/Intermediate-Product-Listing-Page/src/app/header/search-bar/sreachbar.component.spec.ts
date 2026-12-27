import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SreachbarComponent } from './sreachbar.component';

describe('SreachbarComponent', () => {
  let component: SreachbarComponent;
  let fixture: ComponentFixture<SreachbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SreachbarComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SreachbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
