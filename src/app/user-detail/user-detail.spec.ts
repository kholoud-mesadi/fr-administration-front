import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { UserDetail } from './user-detail';
import { ApiHelperService } from '../services/api-helper.service';

describe('UserDetail', () => {

  let component: UserDetail;
  let fixture: ComponentFixture<UserDetail>;

  const mockUser = {
    id: 1,
    lastName: 'Doe',
    firstName: 'John',
    age: 18
  };

  const mockAssociations = [
    {
      id: 1,
      name: 'Association A',
      members: [
        {
          id: 1,
          name: 'Doe',
          firstname: 'John',
          age: 18,
          role: 'President'
        }
      ]
    },
    {
      id: 2,
      name: 'Association B',
      members: []
    }
  ];

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [UserDetail],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => '1'
              }
            }
          }
        },
        {
          provide: ApiHelperService,
          useValue: {
            get: (endpoint: string) => {
              if (endpoint === '/users/1') {
                return of(mockUser);
              }

              return of(mockAssociations);
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load user information', () => {
    expect(component.user()).toEqual(mockUser);
  });

  it('should display only associations of the user', () => {
    expect(component.associations().length).toBe(1);
    expect(component.associations()[0].name)
      .toBe('Association A');
  });

});