import { Component, EventEmitter, Input, OnInit, Output, OnDestroy } from '@angular/core';
import { SmartSearchService } from './smart-search.service';
import { SmartSearchDomain } from './smart-search.domain';

export interface NlsSearchRequest {
  query: string;
  moduleType: string;
  userId: string;
  businessUnit: string;
}

export interface NlsSearchResponse {
  queryId: string;
  queryParams: any;
  message?: string;
  messageType: string;
  promptTokens?: number;
  completionTokens?: number;
  cost?: number;
  fromCache: boolean;
}

export interface NlsHistoryResponse {
  questions: Array<{
    queryId: string;
    question: string;
    timestamp: string;
  }>;
}

@Component({
  selector: 'tip-smart-search',
  templateUrl: './smart-search.html',
  styleUrls: ['./smart-search.css']
})
export class SmartSearchComponent implements OnInit, OnDestroy {
  @Input() moduleType: string = '';
  @Input() lang: any = {};
  @Input() placeholder?: string;
  @Input() exampleQueries?: string[] = [];
  @Output() searchResult = new EventEmitter<any>();
  @Output() searchError = new EventEmitter<string>();

  // Component state
  searchQuery: string = '';
  isSearching: boolean = false;
  recentQueries: string[] = [];
  showHistory: boolean = false;
  showExamples: boolean = false;
  errorMessage: string = '';

  // Configuration
  private maxQueryLength: number = 500;
  private maxRecentQueries: number = 10;

  constructor(
    private smartSearchService: SmartSearchService,
    private domain: SmartSearchDomain
  ) {}

  ngOnInit(): void {
    this.loadRecentQueries();
    this.setDefaultExamples();
    this.initializeLanguage();
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }

  /**
   * Perform the smart search with validation and error handling
   */
  performSearch(): void {
    if (!this.validateSearchQuery()) {
      return;
    }

    this.isSearching = true;
    this.showHistory = false;
    this.showExamples = false;
    this.errorMessage = '';

    this.smartSearchService.search(this.searchQuery, this.moduleType)
      .subscribe({
        next: (response) => {
          this.handleSearchSuccess(response);
        },
        error: (error) => {
          this.handleSearchError(error);
        }
      });
  }

  /**
   * Select a query from history or examples and execute it
   */
  selectQuery(query: string): void {
    this.searchQuery = query;
    this.showHistory = false;
    this.showExamples = false;
    this.performSearch();
  }

  /**
   * Toggle the history dropdown
   */
  toggleHistory(): void {
    if (this.recentQueries.length === 0) {
      this.loadRecentQueries();
    }
    this.showHistory = !this.showHistory;
    this.showExamples = false;
  }

  /**
   * Toggle the examples dropdown
   */
  toggleExamples(): void {
    this.showExamples = !this.showExamples;
    this.showHistory = false;
  }

  /**
   * Clear the search query and hide dropdowns
   */
  clearQuery(): void {
    this.searchQuery = '';
    this.showHistory = false;
    this.showExamples = false;
    this.errorMessage = '';
  }

  /**
   * Handle keyboard events
   */
  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.performSearch();
    } else if (event.key === 'Escape') {
      this.clearQuery();
    }
  }

  /**
   * Handle input changes to clear errors
   */
  onQueryChange(): void {
    if (this.errorMessage) {
      this.errorMessage = '';
    }
  }

  // Private helper methods

  /**
   * Validate the search query before sending
   */
  private validateSearchQuery(): boolean {
    if (!this.searchQuery || !this.searchQuery.trim()) {
      this.errorMessage = this.lang.SMART_SEARCH_EMPTY_QUERY || 'Please enter a search query';
      return false;
    }

    if (this.searchQuery.length > this.maxQueryLength) {
      this.errorMessage = `Query too long (maximum ${this.maxQueryLength} characters)`;
      this.searchError.emit(this.errorMessage);
      return false;
    }

    return true;
  }

  /**
   * Handle successful search response
   */
  private handleSearchSuccess(response: NlsSearchResponse): void {
    this.isSearching = false;
    
    if (response.messageType === 'error') {
      this.errorMessage = response.message || 'Search failed';
      this.searchError.emit(this.errorMessage);
    } else {
      // Emit the query parameters to parent component
      this.searchResult.emit({
        params: response.queryParams,
        querySource: 'NLS',
        fromCache: response.fromCache,
        queryId: response.queryId,
        cost: response.cost,
        tokens: {
          prompt: response.promptTokens,
          completion: response.completionTokens
        }
      });
      
      // Add to recent queries if not from cache
      if (!response.fromCache) {
        this.addToRecentQueries(this.searchQuery);
      }
      
      // Clear the search input
      this.searchQuery = '';
    }
  }

  /**
   * Handle search errors
   */
  private handleSearchError(error: any): void {
    this.isSearching = false;
    console.error('Smart search error:', error);
    
    let errorMessage = 'Search failed. Please try again.';
    
    if (error.status === 400) {
      errorMessage = 'Invalid search query. Please check your input and try again.';
    } else if (error.status === 401) {
      errorMessage = 'Authentication required. Please log in and try again.';
    } else if (error.status === 403) {
      errorMessage = 'You do not have permission to perform this search.';
    } else if (error.status === 429) {
      errorMessage = 'Too many requests. Please wait a moment and try again.';
    } else if (error.status >= 500) {
      errorMessage = 'Server error. Please try again later.';
    }
    
    this.errorMessage = errorMessage;
    this.searchError.emit(errorMessage);
  }

  /**
   * Load recent queries from the service
   */
  private loadRecentQueries(): void {
    this.smartSearchService.getRecentQueries(this.moduleType)
      .subscribe({
        next: (queries) => {
          this.recentQueries = queries || [];
        },
        error: (error) => {
          console.error('Error loading recent queries:', error);
          this.recentQueries = [];
        }
      });
  }

  /**
   * Add a query to recent queries list
   */
  private addToRecentQueries(query: string): void {
    // Add to local list immediately for better UX
    if (!this.recentQueries.includes(query)) {
      this.recentQueries.unshift(query);
      if (this.recentQueries.length > this.maxRecentQueries) {
        this.recentQueries.pop();
      }
    }
  }

  /**
   * Set default example queries based on module type
   */
  private setDefaultExamples(): void {
    if (!this.exampleQueries || this.exampleQueries.length === 0) {
      switch (this.moduleType) {
        case 'NC':
          this.exampleQueries = [
            'Show all high priority NCs created last week',
            'Find NCs assigned to me with status NEW',
            'What NCs are there for part number A12345?',
            'Show open NCs with due date in the next 3 days',
            'Find all NCs with traceability information'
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
            'Find documents assigned to me',
            'Show pending approval documents'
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

  /**
   * Initialize language defaults if not provided
   */
  private initializeLanguage(): void {
    if (!this.lang || Object.keys(this.lang).length === 0) {
      this.lang = {
        SEARCH: 'Search',
        SMART_SEARCH_PLACEHOLDER: 'Ask a question in plain English...',
        EXAMPLE_QUERIES: 'Example queries',
        RECENT_SEARCHES: 'Recent searches',
        CLEAR: 'Clear',
        HISTORY: 'History',
        EXAMPLES: 'Examples',
        LOADING: 'Searching...',
        NO_RECENT_SEARCHES: 'No recent searches',
        SMART_SEARCH_TIPS: 'Tips: Try natural language like "Show high priority items from last week"',
        SMART_SEARCH_EMPTY_QUERY: 'Please enter a search query'
      };
    }
  }

  // Getters for template

  /**
   * Get the appropriate placeholder text
   */
  get searchPlaceholder(): string {
    if (this.placeholder) {
      return this.placeholder;
    }
    
    const moduleMap: { [key: string]: string } = {
      'NC': 'Ask about nonconformances... (e.g., "Show high priority NCs created last week")',
      'IP': 'Ask about inspections... (e.g., "Show failed inspections for part A12345")',
      'DM': 'Ask about documents... (e.g., "Show documents modified this week")',
      'CA': 'Ask about corrective actions... (e.g., "Show overdue corrective actions")',
      'AM': 'Ask about audits... (e.g., "Show audits scheduled for next week")',
      'default': 'Ask a question in plain English...'
    };
    
    return moduleMap[this.moduleType] || moduleMap['default'];
  }

  /**
   * Get character count display
   */
  get characterCount(): string {
    return `${this.searchQuery.length}/${this.maxQueryLength}`;
  }

  /**
   * Check if character count should be shown
   */
  get showCharacterCount(): boolean {
    return this.searchQuery.length > (this.maxQueryLength * 0.8);
  }

  /**
   * Check if search button should be disabled
   */
  get isSearchDisabled(): boolean {
    return this.isSearching || !this.searchQuery?.trim();
  }

  /**
   * Get the search button text
   */
  get searchButtonText(): string {
    return this.isSearching ? (this.lang.LOADING || 'Searching...') : (this.lang.SEARCH || 'Search');
  }

  /**
   * TrackBy function for ngFor performance optimization
   */
  trackByIndex(index: number, item: any): number {
    return index;
  }
}