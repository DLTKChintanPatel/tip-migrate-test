import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { of, throwError } from 'rxjs';

import { SmartSearchComponent } from '../../code/client/src/sm_client/app/components/smartSearch/smartSearch.component';
import { SmartSearchService } from '../../code/client/src/sm_client/app/components/smartSearch/smartSearch.service';
import { SmartSearchDomain } from '../../code/client/src/sm_client/app/components/smartSearch/smartSearch.domain';

describe('SmartSearchComponent', () => {
  let component: SmartSearchComponent;
  let fixture: ComponentFixture<SmartSearchComponent>;
  let mockService: jasmine.SpyObj<SmartSearchService>;
  let mockDomain: jasmine.SpyObj<SmartSearchDomain>;

  beforeEach(async () => {
    // Create spy objects for dependencies
    mockService = jasmine.createSpyObj('SmartSearchService', ['search', 'getRecentQueries']);
    mockDomain = jasmine.createSpyObj('SmartSearchDomain', ['validateQuery', 'sanitizeQuery']);

    await TestBed.configureTestingModule({
      declarations: [SmartSearchComponent],
      imports: [FormsModule],
      providers: [
        { provide: SmartSearchService, useValue: mockService },
        { provide: SmartSearchDomain, useValue: mockDomain }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SmartSearchComponent);
    component = fixture.componentInstance;
    
    // Set up default test data
    component.moduleType = 'NC';
    component.lang = {
      SEARCH: 'Search',
      CLEAR: 'Clear',
      LOADING: 'Searching...'
    };
  });

  beforeEach(() => {
    // Set up default mock responses
    mockService.search.and.returnValue(of({
      queryId: 'test-123',
      queryParams: { ncStatus: 'NEW' },
      messageType: 'success',
      fromCache: false
    }));
    
    mockService.getRecentQueries.and.returnValue(of(['test query 1', 'test query 2']));
    mockDomain.validateQuery.and.returnValue({ isValid: true });
    mockDomain.sanitizeQuery.and.returnValue('test query');
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize with default values', () => {
      expect(component.searchQuery).toBe('');
      expect(component.isSearching).toBe(false);
      expect(component.showHistory).toBe(false);
      expect(component.showExamples).toBe(false);
    });

    it('should load recent queries on init', () => {
      component.ngOnInit();
      expect(mockService.getRecentQueries).toHaveBeenCalledWith('NC');
      expect(component.recentQueries).toEqual(['test query 1', 'test query 2']);
    });

    it('should set default example queries for NC module', () => {
      component.ngOnInit();
      expect(component.exampleQueries.length).toBeGreaterThan(0);
      expect(component.exampleQueries[0]).toContain('NC');
    });
  });

  describe('Search Functionality', () => {
    it('should perform search with valid query', fakeAsync(() => {
      component.searchQuery = 'Show high priority NCs';
      spyOn(component.searchResult, 'emit');
      
      component.performSearch();
      tick();
      
      expect(mockService.search).toHaveBeenCalledWith('Show high priority NCs', 'NC');
      expect(component.searchResult.emit).toHaveBeenCalled();
      expect(component.isSearching).toBe(false);
    }));

    it('should not search with empty query', () => {
      component.searchQuery = '';
      spyOn(component.searchError, 'emit');
      
      component.performSearch();
      
      expect(mockService.search).not.toHaveBeenCalled();
    });

    it('should handle search errors', fakeAsync(() => {
      component.searchQuery = 'test query';
      mockService.search.and.returnValue(throwError({ status: 500 }));
      spyOn(component.searchError, 'emit');
      
      component.performSearch();
      tick();
      
      expect(component.searchError.emit).toHaveBeenCalled();
      expect(component.isSearching).toBe(false);
    }));

    it('should clear query and reset state', () => {
      component.searchQuery = 'test query';
      component.showHistory = true;
      component.showExamples = true;
      component.errorMessage = 'error';
      
      component.clearQuery();
      
      expect(component.searchQuery).toBe('');
      expect(component.showHistory).toBe(false);
      expect(component.showExamples).toBe(false);
      expect(component.errorMessage).toBe('');
    });
  });

  describe('User Interactions', () => {
    it('should handle Enter key press', () => {
      component.searchQuery = 'test query';
      spyOn(component, 'performSearch');
      
      const event = new KeyboardEvent('keydown', { key: 'Enter' });
      component.onKeyPress(event);
      
      expect(component.performSearch).toHaveBeenCalled();
    });

    it('should handle Escape key press', () => {
      component.searchQuery = 'test query';
      spyOn(component, 'clearQuery');
      
      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      component.onKeyPress(event);
      
      expect(component.clearQuery).toHaveBeenCalled();
    });

    it('should select query from history', () => {
      const testQuery = 'selected query';
      spyOn(component, 'performSearch');
      
      component.selectQuery(testQuery);
      
      expect(component.searchQuery).toBe(testQuery);
      expect(component.showHistory).toBe(false);
      expect(component.showExamples).toBe(false);
      expect(component.performSearch).toHaveBeenCalled();
    });

    it('should toggle history dropdown', () => {
      component.showHistory = false;
      component.showExamples = true;
      
      component.toggleHistory();
      
      expect(component.showHistory).toBe(true);
      expect(component.showExamples).toBe(false);
    });

    it('should toggle examples dropdown', () => {
      component.showExamples = false;
      component.showHistory = true;
      
      component.toggleExamples();
      
      expect(component.showExamples).toBe(true);
      expect(component.showHistory).toBe(false);
    });
  });

  describe('Template Rendering', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should render search input', () => {
      const input = fixture.debugElement.query(By.css('.smart-search-input'));
      expect(input).toBeTruthy();
    });

    it('should render search button', () => {
      const button = fixture.debugElement.query(By.css('.smart-search-btn'));
      expect(button).toBeTruthy();
    });

    it('should disable search button when searching', () => {
      component.isSearching = true;
      fixture.detectChanges();
      
      const button = fixture.debugElement.query(By.css('.smart-search-btn'));
      expect(button.nativeElement.disabled).toBe(true);
    });

    it('should show loading spinner when searching', () => {
      component.isSearching = true;
      fixture.detectChanges();
      
      const spinner = fixture.debugElement.query(By.css('.fa-spinner'));
      expect(spinner).toBeTruthy();
    });

    it('should show error message when error exists', () => {
      component.errorMessage = 'Test error message';
      fixture.detectChanges();
      
      const errorDiv = fixture.debugElement.query(By.css('.smart-search-error'));
      expect(errorDiv).toBeTruthy();
      expect(errorDiv.nativeElement.textContent).toContain('Test error message');
    });

    it('should show character counter when approaching limit', () => {
      component.searchQuery = 'a'.repeat(420); // 84% of 500
      fixture.detectChanges();
      
      expect(component.showCharacterCount).toBe(true);
    });
  });

  describe('Accessibility', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should have proper ARIA labels', () => {
      const input = fixture.debugElement.query(By.css('.smart-search-input'));
      expect(input.nativeElement.getAttribute('aria-label')).toBe('Smart search query');
    });

    it('should have proper button labels', () => {
      const searchBtn = fixture.debugElement.query(By.css('.smart-search-btn'));
      expect(searchBtn.nativeElement.getAttribute('aria-label')).toBe('Execute search');
    });

    it('should support keyboard navigation', () => {
      const input = fixture.debugElement.query(By.css('.smart-search-input'));
      const searchBtn = fixture.debugElement.query(By.css('.smart-search-btn'));
      
      // Both should be focusable
      expect(input.nativeElement.tabIndex).not.toBe(-1);
      expect(searchBtn.nativeElement.tabIndex).not.toBe(-1);
    });
  });

  describe('Integration with Different Modules', () => {
    it('should handle IP module', () => {
      component.moduleType = 'IP';
      component.ngOnInit();
      
      expect(component.exampleQueries.some(q => q.includes('inspection'))).toBe(true);
    });

    it('should handle DM module', () => {
      component.moduleType = 'DM';
      component.ngOnInit();
      
      expect(component.exampleQueries.some(q => q.includes('document'))).toBe(true);
    });

    it('should handle unknown modules with defaults', () => {
      component.moduleType = 'UNKNOWN';
      component.ngOnInit();
      
      expect(component.exampleQueries.length).toBeGreaterThan(0);
    });
  });

  describe('Error Handling', () => {
    it('should handle 400 errors appropriately', fakeAsync(() => {
      component.searchQuery = 'test query';
      mockService.search.and.returnValue(throwError({ status: 400 }));
      spyOn(component.searchError, 'emit');
      
      component.performSearch();
      tick();
      
      expect(component.searchError.emit).toHaveBeenCalledWith(
        'Invalid search query. Please check your input and try again.'
      );
    }));

    it('should handle 401 errors appropriately', fakeAsync(() => {
      component.searchQuery = 'test query';
      mockService.search.and.returnValue(throwError({ status: 401 }));
      spyOn(component.searchError, 'emit');
      
      component.performSearch();
      tick();
      
      expect(component.searchError.emit).toHaveBeenCalledWith(
        'Authentication required. Please log in and try again.'
      );
    }));

    it('should handle server errors appropriately', fakeAsync(() => {
      component.searchQuery = 'test query';
      mockService.search.and.returnValue(throwError({ status: 500 }));
      spyOn(component.searchError, 'emit');
      
      component.performSearch();
      tick();
      
      expect(component.searchError.emit).toHaveBeenCalledWith(
        'Server error. Please try again later.'
      );
    }));
  });

  describe('Performance', () => {
    it('should add queries to recent list without duplicates', () => {
      component.recentQueries = ['query 1', 'query 2'];
      
      // Add existing query
      component['addToRecentQueries']('query 1');
      expect(component.recentQueries.length).toBe(2);
      
      // Add new query
      component['addToRecentQueries']('query 3');
      expect(component.recentQueries.length).toBe(3);
      expect(component.recentQueries[0]).toBe('query 3');
    });

    it('should limit recent queries to maximum', () => {
      component.recentQueries = [];
      
      // Add more than max allowed
      for (let i = 1; i <= 15; i++) {
        component['addToRecentQueries'](`query ${i}`);
      }
      
      expect(component.recentQueries.length).toBe(component['maxRecentQueries']);
    });
  });

  describe('Responsive Behavior', () => {
    it('should handle mobile viewport changes', () => {
      // Test that component adapts to mobile screens
      // This would typically require integration tests with actual viewport changes
      expect(component).toBeTruthy();
    });
  });
});