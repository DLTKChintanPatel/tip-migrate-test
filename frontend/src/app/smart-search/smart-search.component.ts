import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import { SmartSearchService } from './smart-search.service';
import { NlsQueryRequest, NlsQueryResponse, NlsHistoryDto } from './smart-search.models';

/**
 * Reusable Smart Search component for natural language queries
 * Supports multiple TIP modules with configurable options
 */
@Component({
  selector: 'app-smart-search',
  templateUrl: './smart-search.component.html',
  styleUrls: ['./smart-search.component.scss']
})
export class SmartSearchComponent implements OnInit, OnDestroy {
  @Input() moduleType: string = 'NC';
  @Input() userId: number | null = null;
  @Input() placeholder: string = 'Ask a question about your data...';
  @Input() showHistory: boolean = true;
  @Input() showExamples: boolean = true;
  @Input() maxQueryLength: number = 500;
  @Input() enableCache: boolean = true;
  @Input() disabled: boolean = false;

  @Output() queryResult = new EventEmitter<any>();
  @Output() queryError = new EventEmitter<string>();
  @Output() queryStarted = new EventEmitter<string>();

  searchForm: FormGroup;
  isLoading: boolean = false;
  lastResponse: NlsQueryResponse | null = null;
  history: NlsHistoryDto[] = [];
  exampleQueries: string[] = [];
  showHistoryPanel: boolean = false;
  showExamplesPanel: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private smartSearchService: SmartSearchService
  ) {
    this.createForm();
  }

  ngOnInit(): void {
    this.setupFormSubscriptions();
    this.loadExampleQueries();
    if (this.showHistory && this.userId) {
      this.loadHistory();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private createForm(): void {
    this.searchForm = this.fb.group({
      question: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(this.maxQueryLength)
      ]],
      useCache: [this.enableCache]
    });
  }

  private setupFormSubscriptions(): void {
    // Auto-clear messages when user types
    this.searchForm.get('question')?.valueChanges
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(() => {
        this.clearMessages();
      });
  }

  onSubmit(): void {
    if (this.searchForm.invalid || this.isLoading || this.disabled) {
      return;
    }

    const question = this.searchForm.get('question')?.value?.trim();
    if (!question) {
      return;
    }

    this.executeSearch(question);
  }

  private executeSearch(question: string): void {
    this.isLoading = true;
    this.clearMessages();
    this.queryStarted.emit(question);

    const request: NlsQueryRequest = {
      question: question,
      moduleType: this.moduleType,
      useCache: this.searchForm.get('useCache')?.value || true,
      userId: this.userId
    };

    this.smartSearchService.processQuery(request)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.isLoading = false;
          this.handleSearchSuccess(response);
        },
        error: (error) => {
          this.isLoading = false;
          this.handleSearchError(error);
        }
      });
  }

  private handleSearchSuccess(response: NlsQueryResponse): void {
    this.lastResponse = response;
    
    if (response.success) {
      this.successMessage = response.cached ? 
        'Results retrieved from cache' : 
        'Query processed successfully';
      
      this.queryResult.emit(response.queryParams);
      
      // Refresh history if user is logged in
      if (this.userId && this.showHistory) {
        this.loadHistory();
      }
    } else {
      this.errorMessage = response.error || 'Query processing failed';
      this.queryError.emit(this.errorMessage);
    }
  }

  private handleSearchError(error: any): void {
    console.error('Smart search error:', error);
    
    if (error.error?.message) {
      this.errorMessage = error.error.message;
    } else if (error.message) {
      this.errorMessage = error.message;
    } else {
      this.errorMessage = 'An unexpected error occurred. Please try again.';
    }
    
    this.queryError.emit(this.errorMessage);
  }

  private loadHistory(): void {
    if (!this.userId) return;

    this.smartSearchService.getUserHistory(this.userId, this.moduleType)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (history) => {
          this.history = history || [];
        },
        error: (error) => {
          console.error('Error loading history:', error);
        }
      });
  }

  private loadExampleQueries(): void {
    this.smartSearchService.getExampleQueries(this.moduleType)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (examples) => {
          this.exampleQueries = examples || [];
        },
        error: (error) => {
          console.error('Error loading examples:', error);
          // Set default examples for NC module
          if (this.moduleType === 'NC') {
            this.exampleQueries = [
              'Show me all high priority NCs created last week',
              'Find NCs assigned to john.smith with status NEW',
              'What NCs are there for part number A12345?',
              'Show open NCs with due date in the next 3 days'
            ];
          }
        }
      });
  }

  selectHistoryItem(item: NlsHistoryDto): void {
    this.searchForm.patchValue({ question: item.question });
    this.showHistoryPanel = false;
  }

  selectExample(example: string): void {
    this.searchForm.patchValue({ question: example });
    this.showExamplesPanel = false;
  }

  toggleHistoryPanel(): void {
    this.showHistoryPanel = !this.showHistoryPanel;
    this.showExamplesPanel = false;
  }

  toggleExamplesPanel(): void {
    this.showExamplesPanel = !this.showExamplesPanel;
    this.showHistoryPanel = false;
  }

  clearSearch(): void {
    this.searchForm.patchValue({ question: '' });
    this.clearMessages();
    this.lastResponse = null;
  }

  private clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
  }

  // Getter methods for template
  get questionControl() {
    return this.searchForm.get('question');
  }

  get isQuestionInvalid(): boolean {
    const control = this.questionControl;
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  get questionErrorMessage(): string {
    const control = this.questionControl;
    if (control?.errors) {
      if (control.errors['required']) {
        return 'Please enter a question';
      }
      if (control.errors['minlength']) {
        return 'Question must be at least 3 characters long';
      }
      if (control.errors['maxlength']) {
        return `Question cannot exceed ${this.maxQueryLength} characters`;
      }
    }
    return '';
  }

  get characterCount(): number {
    return this.questionControl?.value?.length || 0;
  }

  get isNearLimit(): boolean {
    return this.characterCount > this.maxQueryLength * 0.8;
  }

  get canSubmit(): boolean {
    return this.searchForm.valid && !this.isLoading && !this.disabled;
  }

  // Response information getters
  get responseInfo(): string {
    if (!this.lastResponse) return '';
    
    const parts: string[] = [];
    
    if (this.lastResponse.cached) {
      parts.push('Cached result');
    }
    
    if (this.lastResponse.processingTimeMs) {
      parts.push(`${this.lastResponse.processingTimeMs}ms`);
    }
    
    if (this.lastResponse.totalTokens) {
      parts.push(`${this.lastResponse.totalTokens} tokens`);
    }
    
    if (this.lastResponse.cost) {
      parts.push(`$${this.lastResponse.cost.toFixed(4)}`);
    }
    
    return parts.join(' • ');
  }
}