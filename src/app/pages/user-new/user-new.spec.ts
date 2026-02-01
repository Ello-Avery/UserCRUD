import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserNew } from './user-new';

describe('UserNew', () => {
  let component: UserNew;
  let fixture: ComponentFixture<UserNew>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserNew]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserNew);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
