import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { AssociationDetail } from './association-detail';
import { ApiHelperService } from '../services/api-helper.service';

describe('AssociationDetail', () => {

  let component: AssociationDetail;
  let fixture: ComponentFixture<AssociationDetail>;

  const mockAssociation = {
    id: 1,
    name: 'Association Test',
    members: [
      {
        id: 1,
        name: 'Doe',
        firstname: 'John',
        age: 18,
        role: 'President'
      }
    ]
  };

  const mockMinutes = [
    {
      id: 1,
      content: 'Réunion des membres',
      date: '12/12/2026',
      idAssociation: 1,
      voters: [
        {
          id: 1,
          lastName: 'Doe',
          firstName: 'John',
          age: 18
        }
      ]
    }
  ];

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [AssociationDetail],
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
              if (endpoint === '/associations/1') {
                return of(mockAssociation);
              }

              return of(mockMinutes);
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AssociationDetail);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load association information', () => {
    expect(component.association()).toEqual(mockAssociation);
  });

  it('should load association minutes', () => {
    expect(component.minutes()).toEqual(mockMinutes);
  });

});