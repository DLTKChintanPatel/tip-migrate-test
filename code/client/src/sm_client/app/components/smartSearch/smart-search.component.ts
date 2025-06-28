/**
 * SmartSearchComponent - Natural Language Search Component for TIP Application
 * 
 * This component provides a user-friendly interface for natural language search
 * functionality. It integrates with the SmartSearchService to convert user queries
 * into structured search parameters.
 * 
 * @author Agent 6 - Frontend Service Integration Agent
 * @version 1.0.0
 */

import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SmartSearchService, NlsSearchResponse, SmartSearchResult } from './smart-search.service';

/**
 * SmartSearchComponent provides a reusable natural language search interface
 * that can be integrated into any TIP module.
 * 
 * Key Features:
 * - Natural language query input with validation
 * - Search history with recent queries
 * - Example queries to help users understand capabilities
 * - Comprehensive error handling with user feedback
 * - Responsive design for mobile and desktop
 * - Integration with TIP's existing styling and patterns
 * 
 * Usage Example:
 * ```html
 * <tip-smart-search 
 *   [lang]="vari[0]" 
 *   [moduleType]="'NC'"
 *   [placeholder]="'Ask about nonconformances...'"
 *   [exampleQueries]="['Show high priority NCs', 'Find NCs created today']"
 *   (searchResult)="onSmartSearchResult($event)"
 *   (searchError)="onSmartSearchError($event)">
 * </tip-smart-search>
 * ```
 */
@Component({
  selector: 'tip-smart-search',
  templateUrl: './smart-search.component.html',
  styleUrls: ['./smart-search.component.css']
})
export class SmartSearchComponent implements OnInit {
  
  // ============================================================================
  // INPUT PROPERTIES
  // ============================================================================
  
  /** Module type for search context (e.g., 'NC', 'IP', 'DM') */
  @Input() moduleType: string = '';
  
  /** Language object for internationalization */
  @Input() lang: any = {};
  
  /** Custom placeholder text for search input */
  @Input() placeholder?: string;
  
  /** Array of example queries to show users */
  @Input() exampleQueries?: string[] = [];
  
  /** Whether to show advanced options (future enhancement) */
  @Input() showAdvancedOptions: boolean = false;
  
  /** Maximum query length (default from implementation guide) */
  @Input() maxQueryLength: number = 500;
  
  // ============================================================================
  // OUTPUT EVENTS
  // ============================================================================
  
  /** Emitted when search completes successfully */
  @Output() searchResult = new EventEmitter<SmartSearchResult>();
  
  /** Emitted when search encounters an error */
  @Output() searchError = new EventEmitter<string>();
  
  /** Emitted when user starts typing (for analytics) */
  @Output() searchStarted = new EventEmitter<string>();
  
  /** Emitted when user clears the search */
  @Output() searchCleared = new EventEmitter<void>();
  
  // ============================================================================
  // COMPONENT STATE
  // ============================================================================
  
  /** Current search query string */
  searchQuery: string = '';
  
  /** Whether search is currently in progress */
  isSearching: boolean = false;
  
  /** Array of recent search queries */
  recentQueries: string[] = [];
  
  /** Whether to show search history dropdown */
  showHistory: boolean = false;
  
  /** Whether to show example queries dropdown */
  showExamples: boolean = false;
  
  /** Current error message to display */
  errorMessage: string = '';
  
  /** Whether to show error state */
  showError: boolean = false;
  
  /** Search statistics for display */
  searchStats = {
    lastSearchTime: null as Date | null,
    totalSearches: 0,
    fromCache: false
  };

  // ============================================================================
  // CONSTRUCTOR AND LIFECYCLE
  // ============================================================================

  constructor(private smartSearchService: SmartSearchService) {}

  ngOnInit(): void {
    this.initializeComponent();
    this.loadRecentQueries();
    this.setDefaultExamples();
  }

  // ============================================================================
  // PUBLIC METHODS
  // ============================================================================

  /**
   * Perform natural language search
   */
  performSearch(): void {
    // Clear any existing errors
    this.clearError();
    
    // Validate input
    if (!this.searchQuery.trim()) {
      this.showError = true;
      this.errorMessage = 'Please enter a search query';
      return;
    }

    if (this.searchQuery.length > this.maxQueryLength) {
      this.showError = true;
      this.errorMessage = `Query is too long (maximum ${this.maxQueryLength} characters)`;
      return;
    }

    // Start search
    this.isSearching = true;
    this.showHistory = false;
    this.showExamples = false;
    this.searchStarted.emit(this.searchQuery);

    // Call search service
    this.smartSearchService.search(this.searchQuery, this.moduleType)
      .subscribe({
        next: (response: NlsSearchResponse) => {
          this.handleSearchResponse(response);
        },
        error: (error) => {
          this.handleSearchError(error);
        }
      });
  }

  /**
   * Select a query from history or examples
   */
  selectQuery(query: string): void {
    this.searchQuery = query;
    this.showHistory = false;
    this.showExamples = false;
    this.clearError();
    
    // Auto-execute the selected query
    this.performSearch();
  }

  /**
   * Toggle search history dropdown
   */
  toggleHistory(): void {
    if (this.recentQueries.length === 0) {
      this.loadRecentQueries();
    }
    this.showHistory = !this.showHistory;
    this.showExamples = false;
  }

  /**
   * Toggle example queries dropdown
   */
  toggleExamples(): void {
    this.showExamples = !this.showExamples;
    this.showHistory = false;
  }

  /**
   * Clear the search query and reset state
   */
  clearQuery(): void {
    this.searchQuery = '';
    this.showHistory = false;
    this.showExamples = false;
    this.clearError();
    this.searchCleared.emit();
  }

  /**
   * Handle keyboard events
   */
  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.performSearch();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.clearQuery();
    }
  }

  /**
   * Handle input changes for validation
   */
  onInputChange(): void {
    this.clearError();
    
    // Real-time validation for length
    if (this.searchQuery.length > this.maxQueryLength) {
      this.showError = true;
      this.errorMessage = `Query is too long (${this.searchQuery.length}/${this.maxQueryLength} characters)`;
    }
  }

  // ============================================================================
  // PRIVATE METHODS
  // ============================================================================

  /**
   * Initialize component with default settings
   */
  private initializeComponent(): void {
    // Validate required inputs
    if (!this.moduleType) {
      console.warn('SmartSearchComponent: moduleType is required');
      this.moduleType = 'NC'; // Default fallback
    }

    // Initialize language object if not provided
    if (!this.lang) {
      this.lang = {};
    }
  }

  /**
   * Handle successful search response
   */
  private handleSearchResponse(response: NlsSearchResponse): void {
    this.isSearching = false;
    
    // Update search statistics
    this.searchStats.lastSearchTime = new Date();
    this.searchStats.totalSearches++;
    this.searchStats.fromCache = response.fromCache;
    
    if (response.messageType === 'error') {
      // Server returned an error
      this.showError = true;
      this.errorMessage = response.message || 'Search failed';
      this.searchError.emit(this.errorMessage);
    } else {
      // Successful search
      const result: SmartSearchResult = {
        params: response.queryParams,
        querySource: 'NLS',
        fromCache: response.fromCache,
        queryId: response.queryId,
        message: response.message
      };
      
      // Emit successful result
      this.searchResult.emit(result);
      
      // Add to recent queries if not from cache
      if (!response.fromCache) {
        this.addToRecentQueries(this.searchQuery);
      }
      
      // Clear the search input after successful search
      this.searchQuery = '';
      
      // Show cache indicator if applicable
      if (response.fromCache) {
        console.log('Search result loaded from cache');
      }
    }
  }

  /**
   * Handle search errors
   */
  private handleSearchError(error: any): void {
    this.isSearching = false;
    console.error('Smart search error:', error);
    
    const errorDetails = this.smartSearchService.getErrorDetails(error);
    this.showError = true;
    this.errorMessage = errorDetails.message;
    
    this.searchError.emit(errorDetails.message);
  }

  /**
   * Clear error state
   */
  private clearError(): void {
    this.showError = false;
    this.errorMessage = '';
  }

  /**
   * Load recent search queries from service
   */
  private loadRecentQueries(): void {
    this.smartSearchService.getRecentQueries(this.moduleType)
      .subscribe({
        next: (queries: string[]) => {
          this.recentQueries = queries;
        },
        error: (error) => {
          console.error('Error loading recent queries:', error);
          this.recentQueries = [];
        }
      });
  }

  /**
   * Add query to recent queries list
   */
  private addToRecentQueries(query: string): void {
    // Add to local list immediately for better UX
    if (!this.recentQueries.includes(query)) {
      this.recentQueries.unshift(query);
      
      // Keep only the most recent 10 queries
      if (this.recentQueries.length > 10) {
        this.recentQueries.pop();
      }
    }
  }

  /**
   * Set default example queries based on module type
   */
  private setDefaultExamples(): void {
    if (!this.exampleQueries || this.exampleQueries.length === 0) {
      switch (this.moduleType.toUpperCase()) {
        case 'NC':
          this.exampleQueries = [
            'Show all high priority NCs created last week',
            'Find NCs assigned to me with status NEW',
            'What NCs are there for part number A12345?',
            'Show open NCs with due date in the next 3 days',
            'Find NCs with traceability information'
          ];
          break;
        case 'IP':
          this.exampleQueries = [
            'Show inspections for part A12345',
            'Find failed inspections from last week',
            'Show my pending inspections',
            'Find inspections due today'
          ];
          break;
        case 'DM':
          this.exampleQueries = [
            'Show documents modified this week',
            'Find documents by author John Smith',
            'Show expired documents',
            'Find documents for part A12345'
          ];
          break;
        default:
          this.exampleQueries = [
            'Show records created today',
            'Find records assigned to me',
            'Show high priority items',
            'Find records modified this week'
          ];
      }
    }
  }

  // ============================================================================
  // GETTERS FOR TEMPLATE
  // ============================================================================

  /**
   * Get placeholder text for search input
   */
  get searchPlaceholder(): string {
    if (this.placeholder) {
      return this.placeholder;
    }
    
    const moduleMap: { [key: string]: string } = {
      'NC': 'Ask about nonconformances... (e.g., "Show high priority NCs created last week")',
      'IP': 'Ask about inspections... (e.g., "Show failed inspections for part A12345")',
      'DM': 'Ask about documents... (e.g., "Show documents modified this week")',
      'default': 'Ask a question in plain English...'
    };
    
    return moduleMap[this.moduleType.toUpperCase()] || moduleMap['default'];
  }

  /**
   * Get character count display
   */
  get characterCount(): string {
    if (this.searchQuery.length > (this.maxQueryLength * 0.8)) {
      return `${this.searchQuery.length}/${this.maxQueryLength}`;
    }
    return '';
  }

  /**
   * Check if search button should be disabled
   */
  get isSearchDisabled(): boolean {
    return this.isSearching || 
           !this.searchQuery.trim() || 
           this.searchQuery.length > this.maxQueryLength;
  }

  /**
   * Get CSS classes for search input based on state
   */
  get inputCssClasses(): string {
    const classes = ['form-control', 'smart-search-input'];
    
    if (this.showError) {
      classes.push('is-invalid');
    }
    
    if (this.isSearching) {
      classes.push('searching');
    }
    
    return classes.join(' ');
  }
}