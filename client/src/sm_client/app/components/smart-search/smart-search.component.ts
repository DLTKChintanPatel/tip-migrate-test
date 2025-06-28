import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SmartSearchService } from './smart-search.service';

@Component({
  selector: 'tip-smart-search',
  templateUrl: './smart-search.html',
  styleUrls: ['./smart-search.css']
})
export class SmartSearchComponent implements OnInit {
  @Input() moduleType: string = '';
  @Input() lang: any = {};
  @Input() placeholder?: string;
  @Input() exampleQueries?: string[] = [];
  @Output() searchResult = new EventEmitter<any>();
  @Output() searchError = new EventEmitter<string>();

  searchQuery: string = '';
  isSearching: boolean = false;
  recentQueries: string[] = [];
  showHistory: boolean = false;
  showExamples: boolean = false;

  constructor(private smartSearchService: SmartSearchService) {}

  ngOnInit(): void {
    this.loadRecentQueries();
    this.setDefaultExamples();
  }

  performSearch(): void {
    if (!this.searchQuery.trim()) {
      return;
    }

    if (this.searchQuery.length > 500) {
      this.searchError.emit('Search query too long (maximum 500 characters)');
      return;
    }

    this.isSearching = true;
    this.showHistory = false;
    this.showExamples = false;

    this.smartSearchService.search(this.searchQuery, this.moduleType)
      .subscribe({
        next: (response) => {
          this.isSearching = false;
          
          if (response.messageType === 'error') {
            this.searchError.emit(response.message);
          } else {
            // Emit the query parameters to parent component
            this.searchResult.emit({
              params: response.queryParams,
              querySource: 'NLS',
              fromCache: response.fromCache,
              queryId: response.queryId
            });
            
            // Add to recent queries if not from cache
            if (!response.fromCache) {
              this.addToRecentQueries(this.searchQuery);
            }
            
            // Clear the search input
            this.searchQuery = '';
          }
        },
        error: (error) => {
          this.isSearching = false;
          console.error('Smart search error:', error);
          this.searchError.emit('Search failed. Please try again.');
        }
      });
  }

  selectQuery(query: string): void {
    this.searchQuery = query;
    this.showHistory = false;
    this.showExamples = false;
    this.performSearch();
  }

  toggleHistory(): void {
    if (this.recentQueries.length === 0) {
      this.loadRecentQueries();
    }
    this.showHistory = !this.showHistory;
    this.showExamples = false;
  }

  toggleExamples(): void {
    this.showExamples = !this.showExamples;
    this.showHistory = false;
  }

  clearQuery(): void {
    this.searchQuery = '';
    this.showHistory = false;
    this.showExamples = false;
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.performSearch();
    } else if (event.key === 'Escape') {
      this.clearQuery();
    }
  }

  private loadRecentQueries(): void {
    this.smartSearchService.getRecentQueries(this.moduleType)
      .subscribe({
        next: (queries) => {
          this.recentQueries = queries;
        },
        error: (error) => {
          console.error('Error loading recent queries:', error);
          this.recentQueries = [];
        }
      });
  }

  private addToRecentQueries(query: string): void {
    // Add to local list immediately for better UX
    if (!this.recentQueries.includes(query)) {
      this.recentQueries.unshift(query);
      if (this.recentQueries.length > 10) {
        this.recentQueries.pop();
      }
    }
  }

  private setDefaultExamples(): void {
    if (!this.exampleQueries || this.exampleQueries.length === 0) {
      // Set default examples based on module type
      switch (this.moduleType) {
        case 'NC':
          this.exampleQueries = [
            'Show all high priority NCs created last week',
            'Find NCs assigned to me with status NEW',
            'What NCs are there for part number A12345?',
            'Show open NCs with due date in the next 3 days'
          ];
          break;
        case 'IP':
          this.exampleQueries = [
            'Show inspections for part A12345',
            'Find failed inspections from last week',
            'Show my pending inspections'
          ];
          break;
        default:
          this.exampleQueries = [
            'Show records created today',
            'Find records assigned to me',
            'Show high priority items'
          ];
      }
    }
  }

  // Getter for placeholder text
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
    
    return moduleMap[this.moduleType] || moduleMap['default'];
  }
}