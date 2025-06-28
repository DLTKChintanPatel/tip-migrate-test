import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { NonconformanceService } from '../nonconformance/nonconformance.service';
import { UserService } from '../../common/user/user.service';

/**
 * NC module integration with Smart Search component
 * Provides NC-specific search functionality and result handling
 */
@Component({
  selector: 'app-nc-smart-search',
  template: `
    <div class="nc-smart-search-container">
      <div class="search-header">
        <h3>Smart Search for Nonconformances</h3>
        <p class="search-description">
          Ask questions about your NC data in plain English. 
          For example: "Show me high priority NCs created last week" or "Find NCs assigned to john.smith"
        </p>
      </div>

      <app-smart-search
        moduleType="NC"
        [userId]="currentUserId"
        placeholder="Ask a question about nonconformances..."
        [showHistory]="true"
        [showExamples]="true"
        [maxQueryLength]="500"
        [enableCache]="true"
        [disabled]="isSearchDisabled"
        (queryResult)="onSearchResult($event)"
        (queryError)="onSearchError($event)"
        (queryStarted)="onSearchStarted($event)">
      </app-smart-search>

      <!-- Search Results -->
      <div class="search-results" *ngIf="hasSearchResults">
        <div class="results-header">
          <h4>Search Results</h4>
          <span class="result-count" *ngIf="searchResults.length > 0">
            {{ searchResults.length }} {{ searchResults.length === 1 ? 'record' : 'records' }} found
          </span>
        </div>

        <!-- No Results -->
        <div class="no-results" *ngIf="searchResults.length === 0 && !isLoading">
          <i class="icon-search"></i>
          <p>No nonconformances found matching your criteria.</p>
          <button class="modify-search-btn" (click)="clearResults()">
            Try a different search
          </button>
        </div>

        <!-- Results Table -->
        <div class="results-table-container" *ngIf="searchResults.length > 0">
          <table class="results-table">
            <thead>
              <tr>
                <th>NC Number</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Part Number</th>
                <th>Summary</th>
                <th>Assigned To</th>
                <th>Created Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let nc of searchResults; trackBy: trackByNcId" 
                  class="result-row" 
                  [class.high-priority]="nc.ncPriority === 'HIGH'">
                <td>
                  <a [routerLink]="['/nc', nc.ncId]" class="nc-link">
                    {{ nc.ncNumber }}
                  </a>
                </td>
                <td>
                  <span class="status-badge" [class]="'status-' + nc.ncStatus.toLowerCase()">
                    {{ nc.ncStatus }}
                  </span>
                </td>
                <td>
                  <span class="priority-badge" [class]="'priority-' + nc.ncPriority.toLowerCase()">
                    {{ nc.ncPriority }}
                  </span>
                </td>
                <td>{{ nc.nc_pn || '-' }}</td>
                <td class="summary-cell" [title]="nc.ncSummary">
                  {{ truncateText(nc.ncSummary, 60) }}
                </td>
                <td>{{ nc.ncWhoResp || '-' }}</td>
                <td>{{ nc.nc_date_creat | date:'short' }}</td>
                <td>
                  <div class="action-buttons">
                    <button 
                      class="action-btn view-btn" 
                      [routerLink]="['/nc', nc.ncId]"
                      title="View Details">
                      <i class="icon-eye"></i>
                    </button>
                    <button 
                      class="action-btn edit-btn" 
                      [routerLink]="['/nc', nc.ncId, 'edit']"
                      *ngIf="canEditNc(nc)"
                      title="Edit">
                      <i class="icon-edit"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="pagination-container" *ngIf="totalResults > pageSize">
          <nav class="pagination">
            <button 
              class="page-btn prev-btn" 
              [disabled]="currentPage === 0"
              (click)="previousPage()">
              Previous
            </button>
            
            <span class="page-info">
              Page {{ currentPage + 1 }} of {{ totalPages }}
            </span>
            
            <button 
              class="page-btn next-btn" 
              [disabled]="currentPage >= totalPages - 1"
              (click)="nextPage()">
              Next
            </button>
          </nav>
        </div>
      </div>

      <!-- Loading Overlay -->
      <div class="loading-overlay" *ngIf="isLoading">
        <div class="loading-spinner">
          <i class="icon-spinner"></i>
          <p>Searching nonconformances...</p>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./nc-smart-search.component.scss']
})
export class NcSmartSearchComponent implements OnInit, OnDestroy {
  currentUserId: number | null = null;
  isSearchDisabled: boolean = false;
  isLoading: boolean = false;
  
  searchResults: any[] = [];
  hasSearchResults: boolean = false;
  lastQueryParams: any = null;
  
  // Pagination
  currentPage: number = 0;
  pageSize: number = 50;
  totalResults: number = 0;
  totalPages: number = 0;

  private destroy$ = new Subject<void>();

  constructor(
    private ncService: NonconformanceService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadCurrentUser();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadCurrentUser(): void {
    this.userService.getCurrentUser()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (user) => {
          this.currentUserId = user?.id || null;
        },
        error: (error) => {
          console.error('Error loading current user:', error);
          // Continue without user ID - search will still work
        }
      });
  }

  onSearchStarted(question: string): void {
    this.isLoading = true;
    this.clearResults();
    console.log('NC search started:', question);
  }

  onSearchResult(queryParams: any): void {
    this.lastQueryParams = queryParams;
    this.executeNcSearch(queryParams);
  }

  onSearchError(error: string): void {
    this.isLoading = false;
    console.error('NC search error:', error);
    // Error is already displayed by the smart-search component
  }

  private executeNcSearch(queryParams: any): void {
    this.ncService.searchNonconformances(queryParams, this.currentPage, this.pageSize)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.isLoading = false;
          this.searchResults = response.content || response.data || response;
          this.totalResults = response.totalElements || this.searchResults.length;
          this.totalPages = response.totalPages || Math.ceil(this.totalResults / this.pageSize);
          this.hasSearchResults = true;
          
          console.log(`NC search completed: ${this.searchResults.length} results found`);
        },
        error: (error) => {
          this.isLoading = false;
          this.hasSearchResults = true;
          this.searchResults = [];
          console.error('Error executing NC search:', error);
        }
      });
  }

  clearResults(): void {
    this.searchResults = [];
    this.hasSearchResults = false;
    this.lastQueryParams = null;
    this.currentPage = 0;
    this.totalResults = 0;
    this.totalPages = 0;
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.refreshSearch();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.refreshSearch();
    }
  }

  private refreshSearch(): void {
    if (this.lastQueryParams) {
      this.isLoading = true;
      this.executeNcSearch(this.lastQueryParams);
    }
  }

  canEditNc(nc: any): boolean {
    // Basic permission check - in a real app this would check user permissions
    return nc.ncStatus !== 'CLS' && nc.ncStatus !== 'REJ';
  }

  truncateText(text: string, maxLength: number): string {
    if (!text) return '-';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - 3) + '...';
  }

  trackByNcId(index: number, nc: any): any {
    return nc.ncId || nc.id || index;
  }
}