import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { vi } from 'vitest';

import { Nav } from './nav';
import { TokenStorageService } from '../services/token-storage.service';

describe('Nav', () => {

  let component: Nav;
  let fixture: ComponentFixture<Nav>;
  let router: Router;

  const tokenStorageMock = {
    clear: vi.fn()
  };

  beforeEach(async () => {

    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [Nav],
      providers: [
        provideRouter([]),
        {
          provide: TokenStorageService,
          useValue: tokenStorageMock
        }
      ]
    }).compileComponents();

    router = TestBed.inject(Router);

    fixture = TestBed.createComponent(Nav);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should clear the token and redirect on logout', () => {

    const navigateSpy = vi.spyOn(router, 'navigate')
      .mockResolvedValue(true);

    component.logout();

    expect(tokenStorageMock.clear)
      .toHaveBeenCalled();

    expect(navigateSpy)
      .toHaveBeenCalledWith(['/']);
  });

});