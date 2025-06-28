import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { of, throwError } from 'rxjs';

import { SmartSearchComponent } from './smart-search.component';
import { SmartSearchService, NlsSearchResponse } from './smart-search.service';

describe('SmartSearchComponent', () => {
  let component: SmartSearchComponent;
  let fixture: ComponentFixture<SmartSearchComponent>;
  let mockSmartSearchService: jasmine.SpyObj<SmartSearchService>;

  beforeEach(async () => {
    const smartSearchServiceSpy = jasmine.createSpyObj('SmartSearchService', ['search', 'getRecentQueries']);

    await TestBed.configureTestingModule({
      declarations: [SmartSearchComponent],
      imports: [FormsModule],
      providers: [
        { provide: SmartSearchService, useValue: smartSearchServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SmartSearchComponent);
    component = fixture.componentInstance;
    mockSmartSearchService = TestBed.inject(SmartSearchService) as jasmine.SpyObj<SmartSearchService>;

    // Set default input properties
    component.moduleType = 'NC';
    component.lang = {};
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
      expect(component.recentQueries).toEqual([]);
    });

    it('should set default example queries for NC module on init', () => {
      component.ngOnInit();
      
      expect(component.exampleQueries).toBeDefined();
      expect(component.exampleQueries.length).toBeGreaterThan(0);
      expect(component.exampleQueries[0]).toContain('high priority NCs');
    });

    it('should load recent queries on init', () => {
      const mockQueries = ['Query 1', 'Query 2'];
      mockSmartSearchService.getRecentQueries.and.returnValue(of(mockQueries));

      component.ngOnInit();

      expect(mockSmartSearchService.getRecentQueries).toHaveBeenCalledWith('NC');
      expect(component.recentQueries).toEqual(mockQueries);
    });

    it('should handle error when loading recent queries', () => {
      mockSmartSearchService.getRecentQueries.and.returnValue(throwError('Service error'));

      component.ngOnInit();

      expect(component.recentQueries).toEqual([]);
    });
  });

  describe('Search Functionality', () => {
    it('should perform successful search', fakeAsync(() => {
      const mockResponse: NlsSearchResponse = {
        queryId: 'test123',
        queryParams: { ncPriority: 'HIGH' },
        messageType: 'info',
        fromCache: false
      };
      mockSmartSearchService.search.and.returnValue(of(mockResponse));

      component.searchQuery = 'Show high priority NCs';
      spyOn(component.searchResult, 'emit');

      component.performSearch();
      tick();

      expect(component.isSearching).toBe(false);
      expect(component.searchResult.emit).toHaveBeenCalledWith({
        params: mockResponse.queryParams,
        querySource: 'NLS',
        fromCache: false,
        queryId: 'test123'
      });
      expect(component.searchQuery).toBe('');
    }));

    it('should handle search error', fakeAsync(() => {
      mockSmartSearchService.search.and.returnValue(throwError('Search failed'));
      spyOn(component.searchError, 'emit');

      component.searchQuery = 'Test query';
      component.performSearch();
      tick();

      expect(component.isSearching).toBe(false);
      expect(component.searchError.emit).toHaveBeenCalledWith('Search failed. Please try again.');
    }));

    it('should handle API error response', fakeAsync(() => {
      const errorResponse: NlsSearchResponse = {
        queryId: '',
        queryParams: null,
        message: 'Invalid query format',
        messageType: 'error',
        fromCache: false
      };
      mockSmartSearchService.search.and.returnValue(of(errorResponse));
      spyOn(component.searchError, 'emit');

      component.searchQuery = 'Invalid query';
      component.performSearch();
      tick();

      expect(component.searchError.emit).toHaveBeenCalledWith('Invalid query format');
    }));

    it('should not search with empty query', () => {
      component.searchQuery = '';
      spyOn(component, 'performSearch').and.callThrough();

      component.performSearch();

      expect(mockSmartSearchService.search).not.toHaveBeenCalled();
    }

    it('should not search with whitespace-only query', () => {
      component.searchQuery = '   ';
      component.performSearch();

      expect(mockSmartSearchService.search).not.toHaveBeenCalled();
    });

    it('should emit error for query too long', () => {
      spyOn(component.searchError, 'emit');
      component.searchQuery = 'A'.repeat(501);

      component.performSearch();

      expect(component.searchError.emit).toHaveBeenCalledWith('Search query too long (maximum 500 characters)');
      expect(mockSmartSearchService.search).not.toHaveBeenCalled();
    });

    it('should set loading state during search', () => {
      mockSmartSearchService.search.and.returnValue(of({} as NlsSearchResponse));
      component.searchQuery = 'Test query';

      component.performSearch();

      expect(component.isSearching).toBe(true);
    });

    it('should close dropdowns when searching', () => {
      component.showHistory = true;
      component.showExamples = true;
      mockSmartSearchService.search.and.returnValue(of({} as NlsSearchResponse));

      component.searchQuery = 'Test query';
      component.performSearch();

      expect(component.showHistory).toBe(false);
      expect(component.showExamples).toBe(false);
    });
  });

  describe('User Interactions', () => {
    it('should select query and perform search', fakeAsync(() => {
      const mockResponse: NlsSearchResponse = {
        queryId: 'test123',
        queryParams: { ncPriority: 'HIGH' },
        messageType: 'info',
        fromCache: false
      };
      mockSmartSearchService.search.and.returnValue(of(mockResponse));
      spyOn(component, 'performSearch').and.callThrough();

      component.selectQuery('Show high priority NCs');
      tick();

      expect(component.searchQuery).toBe('Show high priority NCs');
      expect(component.performSearch).toHaveBeenCalled();
      expect(component.showHistory).toBe(false);
      expect(component.showExamples).toBe(false);
    }));

    it('should toggle history dropdown', () => {
      const mockQueries = ['Query 1', 'Query 2'];
      mockSmartSearchService.getRecentQueries.and.returnValue(of(mockQueries));

      component.toggleHistory();

      expect(component.showHistory).toBe(true);
      expect(component.showExamples).toBe(false);

      component.toggleHistory();

      expect(component.showHistory).toBe(false);
    });

    it('should toggle examples dropdown', () => {
      component.toggleExamples();

      expect(component.showExamples).toBe(true);
      expect(component.showHistory).toBe(false);

      component.toggleExamples();

      expect(component.showExamples).toBe(false);
    });

    it('should clear query and close dropdowns', () => {
      component.searchQuery = 'Test query';
      component.showHistory = true;
      component.showExamples = true;

      component.clearQuery();

      expect(component.searchQuery).toBe('');
      expect(component.showHistory).toBe(false);
      expect(component.showExamples).toBe(false);
    });

    it('should handle Enter key press', () => {
      spyOn(component, 'performSearch');
      const event = new KeyboardEvent('keydown', { key: 'Enter' });

      component.onKeyPress(event);

      expect(component.performSearch).toHaveBeenCalled();
    });

    it('should handle Escape key press', () => {
      spyOn(component, 'clearQuery');
      const event = new KeyboardEvent('keydown', { key: 'Escape' });

      component.onKeyPress(event);

      expect(component.clearQuery).toHaveBeenCalled();
    });

    it('should ignore other key presses', () => {
      spyOn(component, 'performSearch');
      spyOn(component, 'clearQuery');
      const event = new KeyboardEvent('keydown', { key: 'A' });

      component.onKeyPress(event);

      expect(component.performSearch).not.toHaveBeenCalled();
      expect(component.clearQuery).not.toHaveBeenCalled();
    });
  });

  describe('Recent Queries Management', () => {
    it('should add query to recent queries', () => {
      component.recentQueries = ['Query 1'];
      
      const newQuery = 'Query 2';
      component['addToRecentQueries'](newQuery);

      expect(component.recentQueries).toEqual(['Query 2', 'Query 1']);
    });

    it('should not add duplicate query', () => {
      component.recentQueries = ['Query 1', 'Query 2'];
      
      component['addToRecentQueries']('Query 1');

      expect(component.recentQueries).toEqual(['Query 1', 'Query 2']);
    });

    it('should limit recent queries to 10 items', () => {
      component.recentQueries = Array.from({ length: 10 }, (_, i) => `Query ${i + 1}`);
      
      component['addToRecentQueries']('New Query');

      expect(component.recentQueries.length).toBe(10);
      expect(component.recentQueries[0]).toBe('New Query');
      expect(component.recentQueries).not.toContain('Query 10');
    });

    it('should add to recent queries on successful search', fakeAsync(() => {
      const mockResponse: NlsSearchResponse = {
        queryId: 'test123',
        queryParams: { ncPriority: 'HIGH' },
        messageType: 'info',
        fromCache: false
      };
      mockSmartSearchService.search.and.returnValue(of(mockResponse));

      component.searchQuery = 'New search query';
      component.performSearch();
      tick();

      expect(component.recentQueries).toContain('New search query');
    }));

    it('should not add to recent queries for cached results', fakeAsync(() => {
      const mockResponse: NlsSearchResponse = {
        queryId: 'test123',
        queryParams: { ncPriority: 'HIGH' },
        messageType: 'info',
        fromCache: true
      };
      mockSmartSearchService.search.and.returnValue(of(mockResponse));

      component.recentQueries = [];
      component.searchQuery = 'Cached query';
      component.performSearch();
      tick();

      expect(component.recentQueries).not.toContain('Cached query');
    }));
  });

  describe('Template Interactions', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should render search input', () => {
      const searchInput = fixture.debugElement.query(By.css('.smart-search-input'));
      expect(searchInput).toBeTruthy();
    });

    it('should bind search query to input', () => {
      const searchInput = fixture.debugElement.query(By.css('.smart-search-input'));
      const inputElement = searchInput.nativeElement as HTMLInputElement;

      component.searchQuery = 'Test query';
      fixture.detectChanges();

      expect(inputElement.value).toBe('Test query');
    });

    it('should disable search button when searching', () => {
      component.isSearching = true;
      fixture.detectChanges();

      const searchButton = fixture.debugElement.query(By.css('.smart-search-btn'));
      expect(searchButton.nativeElement.disabled).toBe(true);
    });

    it('should disable search button when query is empty', () => {
      component.searchQuery = '';
      fixture.detectChanges();

      const searchButton = fixture.debugElement.query(By.css('.smart-search-btn'));
      expect(searchButton.nativeElement.disabled).toBe(true);
    });

    it('should show spinner when searching', () => {
      component.isSearching = true;
      fixture.detectChanges();

      const spinner = fixture.debugElement.query(By.css('.spinner-border'));
      expect(spinner).toBeTruthy();
    });

    it('should show character counter for long queries', () => {
      component.searchQuery = 'A'.repeat(450);
      fixture.detectChanges();

      const charCounter = fixture.debugElement.query(By.css('.small.text-muted'));
      expect(charCounter).toBeTruthy();
      expect(charCounter.nativeElement.textContent).toContain('450/500');
    });

    it('should show examples dropdown when toggled', () => {
      component.showExamples = true;
      component.exampleQueries = ['Example 1', 'Example 2'];
      fixture.detectChanges();

      const examplesDropdown = fixture.debugElement.query(By.css('.smart-search-dropdown'));
      expect(examplesDropdown).toBeTruthy();

      const exampleButtons = fixture.debugElement.queryAll(By.css('.example-query-btn'));
      expect(exampleButtons.length).toBe(2);
    });

    it('should show history dropdown when toggled', () => {
      component.showHistory = true;
      component.recentQueries = ['Recent 1', 'Recent 2'];
      fixture.detectChanges();

      const historyDropdown = fixture.debugElement.query(By.css('.smart-search-dropdown'));
      expect(historyDropdown).toBeTruthy();

      const historyItems = fixture.debugElement.queryAll(By.css('.recent-query-item'));
      expect(historyItems.length).toBe(2);
    });

    it('should show tips when no dropdowns are open', () => {
      component.showHistory = false;
      component.showExamples = false;
      component.isSearching = false;
      fixture.detectChanges();

      const tips = fixture.debugElement.query(By.css('.smart-search-tips'));
      expect(tips).toBeTruthy();
    });

    it('should call performSearch when search button clicked', () => {
      spyOn(component, 'performSearch');
      component.searchQuery = 'Test query';
      fixture.detectChanges();

      const searchButton = fixture.debugElement.query(By.css('.smart-search-btn'));
      searchButton.nativeElement.click();

      expect(component.performSearch).toHaveBeenCalled();
    });

    it('should call toggleHistory when history button clicked', () => {
      spyOn(component, 'toggleHistory');

      const historyButton = fixture.debugElement.queryAll(By.css('.btn'))[1]; // Second button
      historyButton.nativeElement.click();

      expect(component.toggleHistory).toHaveBeenCalled();
    });

    it('should call selectQuery when example query clicked', () => {
      spyOn(component, 'selectQuery');
      component.showExamples = true;
      component.exampleQueries = ['Example query'];
      fixture.detectChanges();

      const exampleButton = fixture.debugElement.query(By.css('.example-query-btn'));
      exampleButton.nativeElement.click();

      expect(component.selectQuery).toHaveBeenCalledWith('Example query');
    });
  });

  describe('Placeholder Text', () => {
    it('should return module-specific placeholder for NC', () => {
      component.moduleType = 'NC';
      const placeholder = component.searchPlaceholder;
      
      expect(placeholder).toContain('nonconformances');
    });

    it('should return module-specific placeholder for IP', () => {
      component.moduleType = 'IP';
      const placeholder = component.searchPlaceholder;
      
      expect(placeholder).toContain('inspections');
    });

    it('should return custom placeholder when provided', () => {
      component.placeholder = 'Custom placeholder text';
      const placeholder = component.searchPlaceholder;
      
      expect(placeholder).toBe('Custom placeholder text');
    });

    it('should return default placeholder for unknown module', () => {
      component.moduleType = 'UNKNOWN';
      const placeholder = component.searchPlaceholder;
      
      expect(placeholder).toContain('Ask a question in plain English');
    });
  });

  describe('Example Queries', () => {
    it('should set default examples for NC module', () => {
      component.moduleType = 'NC';
      component.exampleQueries = [];
      
      component['setDefaultExamples']();
      
      expect(component.exampleQueries.length).toBeGreaterThan(0);
      expect(component.exampleQueries[0]).toContain('high priority NCs');
    });

    it('should set default examples for IP module', () => {
      component.moduleType = 'IP';
      component.exampleQueries = [];
      
      component['setDefaultExamples']();
      
      expect(component.exampleQueries.length).toBeGreaterThan(0);
      expect(component.exampleQueries[0]).toContain('inspections');
    });

    it('should not override provided example queries', () => {
      const customExamples = ['Custom example 1', 'Custom example 2'];
      component.exampleQueries = customExamples;
      
      component['setDefaultExamples']();
      
      expect(component.exampleQueries).toEqual(customExamples);
    });
  });

  describe('Accessibility', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should have proper ARIA labels', () => {
      const searchInput = fixture.debugElement.query(By.css('.smart-search-input'));
      expect(searchInput.nativeElement.getAttribute('aria-label')).toBeTruthy();
    });

    it('should have keyboard navigation support', () => {
      const searchInput = fixture.debugElement.query(By.css('.smart-search-input'));
      spyOn(component, 'onKeyPress');

      searchInput.nativeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));

      expect(component.onKeyPress).toHaveBeenCalled();
    });

    it('should have proper button titles for screen readers', () => {
      const buttons = fixture.debugElement.queryAll(By.css('button[title]'));
      expect(buttons.length).toBeGreaterThan(0);
      
      buttons.forEach(button => {
        expect(button.nativeElement.title).toBeTruthy();
      });
    });
  });
});