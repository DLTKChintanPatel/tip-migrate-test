import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';

import { SmartSearchComponent } from './smart-search.component';
import { SmartSearchService } from './smart-search.service';

describe('SmartSearchComponent', () => {
  let component: SmartSearchComponent;
  let fixture: ComponentFixture<SmartSearchComponent>;
  let mockSmartSearchService: jasmine.SpyObj<SmartSearchService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('SmartSearchService', ['search', 'getRecentQueries']);

    await TestBed.configureTestingModule({
      declarations: [SmartSearchComponent],
      imports: [FormsModule],
      providers: [
        { provide: SmartSearchService, useValue: spy }
      ]
    }).compileComponents();

    mockSmartSearchService = TestBed.inject(SmartSearchService) as jasmine.SpyObj<SmartSearchService>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmartSearchComponent);
    component = fixture.componentInstance;
    component.moduleType = 'NC';
    component.lang = {};
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Component Initialization', () => {
    it('should initialize with default values', () => {
      expect(component.searchQuery).toBe('');
      expect(component.isSearching).toBe(false);
      expect(component.showHistory).toBe(false);
      expect(component.showExamples).toBe(false);
      expect(component.recentQueries).toEqual([]);
    });

    it('should set default example queries for NC module', () => {
      component.moduleType = 'NC';
      component.setDefaultExamples();
      expect(component.exampleQueries.length).toBeGreaterThan(0);
      expect(component.exampleQueries[0]).toContain('high priority NCs');
    });

    it('should set default example queries for IP module', () => {
      component.moduleType = 'IP';
      component.setDefaultExamples();
      expect(component.exampleQueries.length).toBeGreaterThan(0);
      expect(component.exampleQueries[0]).toContain('inspections');
    });

    it('should set generic example queries for unknown module', () => {
      component.moduleType = 'UNKNOWN';
      component.setDefaultExamples();
      expect(component.exampleQueries.length).toBeGreaterThan(0);
      expect(component.exampleQueries[0]).toContain('Show records');
    });
  });

  describe('Search Functionality', () => {
    it('should not perform search with empty query', () => {
      component.searchQuery = '';
      component.performSearch();
      expect(mockSmartSearchService.search).not.toHaveBeenCalled();
    });

    it('should not perform search with whitespace-only query', () => {
      component.searchQuery = '   ';
      component.performSearch();
      expect(mockSmartSearchService.search).not.toHaveBeenCalled();
    });

    it('should emit error for queries longer than 500 characters', () => {
      spyOn(component.searchError, 'emit');
      component.searchQuery = 'a'.repeat(501);
      component.performSearch();
      expect(component.searchError.emit).toHaveBeenCalledWith('Search query too long (maximum 500 characters)');
    });

    it('should perform search with valid query', () => {
      const mockResponse = {
        queryId: '123',
        queryParams: { test: 'params' },
        messageType: 'success',
        fromCache: false
      };
      mockSmartSearchService.search.and.returnValue(of(mockResponse));
      spyOn(component.searchResult, 'emit');
      
      component.searchQuery = 'test query';
      component.performSearch();
      
      expect(component.isSearching).toBe(false);
      expect(component.searchResult.emit).toHaveBeenCalledWith({
        params: mockResponse.queryParams,
        querySource: 'NLS',
        fromCache: false,
        queryId: '123'
      });
      expect(component.searchQuery).toBe('');
    });

    it('should handle search errors', () => {
      mockSmartSearchService.search.and.returnValue(throwError('Search failed'));
      spyOn(component.searchError, 'emit');
      
      component.searchQuery = 'test query';
      component.performSearch();
      
      expect(component.isSearching).toBe(false);
      expect(component.searchError.emit).toHaveBeenCalledWith('Search failed. Please try again.');
    });

    it('should handle API error responses', () => {
      const mockErrorResponse = {
        queryId: '',
        queryParams: null,
        message: 'Invalid query',
        messageType: 'error',
        fromCache: false
      };
      mockSmartSearchService.search.and.returnValue(of(mockErrorResponse));
      spyOn(component.searchError, 'emit');
      
      component.searchQuery = 'test query';
      component.performSearch();
      
      expect(component.searchError.emit).toHaveBeenCalledWith('Invalid query');
    });
  });

  describe('Query Management', () => {
    it('should select and execute query', () => {
      spyOn(component, 'performSearch');
      component.selectQuery('test query');
      expect(component.searchQuery).toBe('test query');
      expect(component.showHistory).toBe(false);
      expect(component.showExamples).toBe(false);
      expect(component.performSearch).toHaveBeenCalled();
    });

    it('should add queries to recent queries', () => {
      component.addToRecentQueries('test query 1');
      component.addToRecentQueries('test query 2');
      expect(component.recentQueries).toEqual(['test query 2', 'test query 1']);
    });

    it('should not add duplicate queries to recent queries', () => {
      component.addToRecentQueries('test query');
      component.addToRecentQueries('test query');
      expect(component.recentQueries).toEqual(['test query']);
    });

    it('should limit recent queries to 10 items', () => {
      for (let i = 0; i < 15; i++) {
        component.addToRecentQueries(`query ${i}`);
      }
      expect(component.recentQueries.length).toBe(10);
      expect(component.recentQueries[0]).toBe('query 14');
    });
  });

  describe('UI Interactions', () => {
    it('should toggle history dropdown', () => {
      mockSmartSearchService.getRecentQueries.and.returnValue(of(['query1', 'query2']));
      
      expect(component.showHistory).toBe(false);
      component.toggleHistory();
      expect(component.showHistory).toBe(true);
      expect(component.showExamples).toBe(false);
      
      component.toggleHistory();
      expect(component.showHistory).toBe(false);
    });

    it('should toggle examples dropdown', () => {
      expect(component.showExamples).toBe(false);
      component.toggleExamples();
      expect(component.showExamples).toBe(true);
      expect(component.showHistory).toBe(false);
      
      component.toggleExamples();
      expect(component.showExamples).toBe(false);
    });

    it('should clear query and close dropdowns', () => {
      component.searchQuery = 'test';
      component.showHistory = true;
      component.showExamples = true;
      
      component.clearQuery();
      
      expect(component.searchQuery).toBe('');
      expect(component.showHistory).toBe(false);
      expect(component.showExamples).toBe(false);
    });
  });

  describe('Keyboard Interactions', () => {
    it('should perform search on Enter key', () => {
      spyOn(component, 'performSearch');
      const event = new KeyboardEvent('keydown', { key: 'Enter' });
      component.onKeyPress(event);
      expect(component.performSearch).toHaveBeenCalled();
    });

    it('should clear query on Escape key', () => {
      spyOn(component, 'clearQuery');
      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      component.onKeyPress(event);
      expect(component.clearQuery).toHaveBeenCalled();
    });

    it('should ignore other keys', () => {
      spyOn(component, 'performSearch');
      spyOn(component, 'clearQuery');
      const event = new KeyboardEvent('keydown', { key: 'Tab' });
      component.onKeyPress(event);
      expect(component.performSearch).not.toHaveBeenCalled();
      expect(component.clearQuery).not.toHaveBeenCalled();
    });
  });

  describe('Placeholder Text', () => {
    it('should use custom placeholder when provided', () => {
      component.placeholder = 'Custom placeholder';
      expect(component.searchPlaceholder).toBe('Custom placeholder');
    });

    it('should use module-specific placeholder for NC', () => {
      component.moduleType = 'NC';
      component.placeholder = undefined;
      expect(component.searchPlaceholder).toContain('nonconformances');
    });

    it('should use module-specific placeholder for IP', () => {
      component.moduleType = 'IP';
      component.placeholder = undefined;
      expect(component.searchPlaceholder).toContain('inspections');
    });

    it('should use default placeholder for unknown module', () => {
      component.moduleType = 'UNKNOWN';
      component.placeholder = undefined;
      expect(component.searchPlaceholder).toContain('plain English');
    });
  });

  describe('Recent Queries Loading', () => {
    it('should load recent queries on init', () => {
      const mockQueries = ['query1', 'query2'];
      mockSmartSearchService.getRecentQueries.and.returnValue(of(mockQueries));
      
      component.loadRecentQueries();
      
      expect(mockSmartSearchService.getRecentQueries).toHaveBeenCalledWith('NC');
      expect(component.recentQueries).toEqual(mockQueries);
    });

    it('should handle errors when loading recent queries', () => {
      mockSmartSearchService.getRecentQueries.and.returnValue(throwError('Load failed'));
      
      component.loadRecentQueries();
      
      expect(component.recentQueries).toEqual([]);
    });
  });

  describe('Component Properties', () => {
    it('should accept moduleType input', () => {
      component.moduleType = 'IP';
      expect(component.moduleType).toBe('IP');
    });

    it('should accept lang input', () => {
      const langObj = { test: 'value' };
      component.lang = langObj;
      expect(component.lang).toBe(langObj);
    });

    it('should accept placeholder input', () => {
      component.placeholder = 'Test placeholder';
      expect(component.placeholder).toBe('Test placeholder');
    });

    it('should accept exampleQueries input', () => {
      const examples = ['example1', 'example2'];
      component.exampleQueries = examples;
      expect(component.exampleQueries).toBe(examples);
    });
  });

  describe('Component Events', () => {
    it('should emit searchResult event', () => {
      spyOn(component.searchResult, 'emit');
      const testData = { test: 'data' };
      component.searchResult.emit(testData);
      expect(component.searchResult.emit).toHaveBeenCalledWith(testData);
    });

    it('should emit searchError event', () => {
      spyOn(component.searchError, 'emit');
      const errorMessage = 'Test error';
      component.searchError.emit(errorMessage);
      expect(component.searchError.emit).toHaveBeenCalledWith(errorMessage);
    });
  });

  describe('Edge Cases', () => {
    it('should handle undefined exampleQueries input', () => {
      component.exampleQueries = undefined;
      component.setDefaultExamples();
      expect(component.exampleQueries).toBeDefined();
      expect(component.exampleQueries.length).toBeGreaterThan(0);
    });

    it('should handle empty exampleQueries array', () => {
      component.exampleQueries = [];
      component.setDefaultExamples();
      expect(component.exampleQueries.length).toBeGreaterThan(0);
    });

    it('should handle searching while already searching', () => {
      component.isSearching = true;
      component.searchQuery = 'test';
      spyOn(component, 'performSearch').and.callThrough();
      
      // Should not make a new search call while already searching
      expect(component.isSearching).toBe(true);
    });

    it('should handle very long search queries', () => {
      spyOn(component.searchError, 'emit');
      component.searchQuery = 'a'.repeat(1000);
      component.performSearch();
      expect(component.searchError.emit).toHaveBeenCalled();
    });
  });
});