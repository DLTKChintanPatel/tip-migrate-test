import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { SyncMessage, ConflictResolutionStrategy } from '../services/real-time-sync.service';

export interface ConflictResolutionOption {
  id: string;
  description: string;
  strategy: ConflictResolutionStrategy;
  previewData: any;
  confidenceScore: number;
}

export interface ConflictData {
  type: string;
  conflictingFields: string[];
  message1: SyncMessage;
  message2: SyncMessage;
  description: string;
  severity: string;
  options: ConflictResolutionOption[];
}

@Component({
  selector: 'app-conflict-resolution',
  template: `
    <div class="conflict-resolution-modal" *ngIf="conflictData">
      <div class="modal-overlay" (click)="onCancel()"></div>
      <div class="modal-content">
        <div class="modal-header">
          <h3>Data Conflict Detected</h3>
          <button class="close-btn" (click)="onCancel()">&times;</button>
        </div>
        
        <div class="modal-body">
          <div class="conflict-info">
            <div class="alert alert-warning">
              <i class="icon-warning"></i>
              <span>{{ conflictData.description }}</span>
            </div>
            
            <div class="conflict-details">
              <h4>Record Information</h4>
              <p><strong>Record ID:</strong> {{ conflictData.message1.recordId }}</p>
              <p><strong>Record Type:</strong> {{ conflictData.message1.recordType }}</p>
              <p><strong>Conflicting Fields:</strong> {{ conflictData.conflictingFields.join(', ') }}</p>
            </div>
          </div>
          
          <div class="conflict-options">
            <h4>Resolution Options</h4>
            <div class="options-list">
              <div class="option-item" 
                   *ngFor="let option of conflictData.options; let i = index"
                   [class.selected]="selectedOptionId === option.id"
                   (click)="selectOption(option.id)">
                <div class="option-header">
                  <input type="radio" 
                         [id]="'option-' + i" 
                         name="conflictOption" 
                         [value]="option.id"
                         [(ngModel)]="selectedOptionId">
                  <label [for]="'option-' + i" class="option-title">
                    {{ option.description }}
                  </label>
                  <span class="confidence-score" 
                        [class.high-confidence]="option.confidenceScore >= 0.8"
                        [class.medium-confidence]="option.confidenceScore >= 0.5 && option.confidenceScore < 0.8"
                        [class.low-confidence]="option.confidenceScore < 0.5">
                    {{ (option.confidenceScore * 100) | number:'1.0-0' }}% confidence
                  </span>
                </div>
                
                <div class="option-preview" *ngIf="selectedOptionId === option.id && option.previewData">
                  <h5>Preview of Changes</h5>
                  <div class="preview-data">
                    <div class="data-comparison">
                      <div class="comparison-column">
                        <h6>Current Version</h6>
                        <pre>{{ formatPreviewData(getCurrentVersionData()) }}</pre>
                      </div>
                      <div class="comparison-column">
                        <h6>After Resolution</h6>
                        <pre>{{ formatPreviewData(option.previewData) }}</pre>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="conflict-details-section" *ngIf="showDetails">
            <h4>Detailed Comparison</h4>
            <div class="comparison-table">
              <table>
                <thead>
                  <tr>
                    <th>Field</th>
                    <th>Your Version</th>
                    <th>Other Version</th>
                    <th>Conflict Type</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let field of conflictData.conflictingFields">
                    <td>{{ field }}</td>
                    <td>{{ getFieldValue(conflictData.message1.data, field) }}</td>
                    <td>{{ getFieldValue(conflictData.message2.data, field) }}</td>
                    <td>
                      <span class="conflict-type-badge">Data Mismatch</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <div class="modal-footer">
          <div class="footer-actions">
            <button class="btn btn-link" (click)="toggleDetails()">
              {{ showDetails ? 'Hide' : 'Show' }} Details
            </button>
            <div class="action-buttons">
              <button class="btn btn-secondary" (click)="onCancel()">
                Cancel
              </button>
              <button class="btn btn-primary" 
                      [disabled]="!selectedOptionId"
                      (click)="onResolve()">
                Resolve Conflict
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .conflict-resolution-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .modal-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
    }
    
    .modal-content {
      position: relative;
      background: white;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      max-width: 800px;
      width: 90%;
      max-height: 90%;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    
    .modal-header {
      padding: 20px;
      border-bottom: 1px solid #e0e0e0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .modal-header h3 {
      margin: 0;
      color: #333;
    }
    
    .close-btn {
      background: none;
      border: none;
      font-size: 24px;
      cursor: pointer;
      color: #666;
    }
    
    .modal-body {
      padding: 20px;
      flex: 1;
      overflow-y: auto;
    }
    
    .alert {
      padding: 12px 16px;
      border-radius: 4px;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .alert-warning {
      background-color: #fff3cd;
      border: 1px solid #ffeaa7;
      color: #856404;
    }
    
    .conflict-details {
      margin-bottom: 20px;
      padding: 16px;
      background-color: #f8f9fa;
      border-radius: 4px;
    }
    
    .conflict-details h4 {
      margin: 0 0 10px 0;
      color: #333;
    }
    
    .conflict-details p {
      margin: 5px 0;
      color: #666;
    }
    
    .options-list {
      margin-top: 10px;
    }
    
    .option-item {
      border: 2px solid #e0e0e0;
      border-radius: 4px;
      margin-bottom: 10px;
      padding: 16px;
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .option-item:hover {
      border-color: #007bff;
    }
    
    .option-item.selected {
      border-color: #007bff;
      background-color: #f0f8ff;
    }
    
    .option-header {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .option-title {
      flex: 1;
      font-weight: 500;
      color: #333;
      cursor: pointer;
    }
    
    .confidence-score {
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
    }
    
    .high-confidence {
      background-color: #d4edda;
      color: #155724;
    }
    
    .medium-confidence {
      background-color: #fff3cd;
      color: #856404;
    }
    
    .low-confidence {
      background-color: #f8d7da;
      color: #721c24;
    }
    
    .option-preview {
      margin-top: 15px;
      padding-top: 15px;
      border-top: 1px solid #e0e0e0;
    }
    
    .option-preview h5 {
      margin: 0 0 10px 0;
      color: #333;
    }
    
    .data-comparison {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-top: 10px;
    }
    
    .comparison-column h6 {
      margin: 0 0 8px 0;
      color: #666;
      font-size: 14px;
    }
    
    .comparison-column pre {
      background-color: #f8f9fa;
      border: 1px solid #e0e0e0;
      border-radius: 4px;
      padding: 10px;
      font-size: 12px;
      margin: 0;
      white-space: pre-wrap;
      word-wrap: break-word;
    }
    
    .comparison-table {
      margin-top: 10px;
    }
    
    .comparison-table table {
      width: 100%;
      border-collapse: collapse;
    }
    
    .comparison-table th,
    .comparison-table td {
      padding: 10px;
      text-align: left;
      border-bottom: 1px solid #e0e0e0;
    }
    
    .comparison-table th {
      background-color: #f8f9fa;
      font-weight: 500;
    }
    
    .conflict-type-badge {
      background-color: #dc3545;
      color: white;
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 12px;
    }
    
    .modal-footer {
      padding: 20px;
      border-top: 1px solid #e0e0e0;
    }
    
    .footer-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .action-buttons {
      display: flex;
      gap: 10px;
    }
    
    .btn {
      padding: 8px 16px;
      border-radius: 4px;
      border: 1px solid transparent;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.2s;
    }
    
    .btn-primary {
      background-color: #007bff;
      color: white;
      border-color: #007bff;
    }
    
    .btn-primary:hover:not(:disabled) {
      background-color: #0056b3;
      border-color: #0056b3;
    }
    
    .btn-primary:disabled {
      background-color: #6c757d;
      border-color: #6c757d;
      cursor: not-allowed;
    }
    
    .btn-secondary {
      background-color: #6c757d;
      color: white;
      border-color: #6c757d;
    }
    
    .btn-secondary:hover {
      background-color: #545b62;
      border-color: #545b62;
    }
    
    .btn-link {
      background: none;
      border: none;
      color: #007bff;
      text-decoration: underline;
      cursor: pointer;
    }
    
    .btn-link:hover {
      color: #0056b3;
    }
  `]
})
export class ConflictResolutionComponent implements OnInit {
  @Input() conflictData: ConflictData | null = null;
  @Output() resolved = new EventEmitter<{optionId: string, customData?: any}>();
  @Output() cancelled = new EventEmitter<void>();

  selectedOptionId: string = '';
  showDetails: boolean = false;

  ngOnInit() {
    // Auto-select the highest confidence option
    if (this.conflictData && this.conflictData.options.length > 0) {
      const bestOption = this.conflictData.options.reduce((prev, current) => 
        (prev.confidenceScore > current.confidenceScore) ? prev : current
      );
      this.selectedOptionId = bestOption.id;
    }
  }

  selectOption(optionId: string) {
    this.selectedOptionId = optionId;
  }

  toggleDetails() {
    this.showDetails = !this.showDetails;
  }

  onResolve() {
    if (this.selectedOptionId) {
      this.resolved.emit({
        optionId: this.selectedOptionId,
        customData: this.getSelectedOptionData()
      });
    }
  }

  onCancel() {
    this.cancelled.emit();
  }

  getFieldValue(data: any, fieldPath: string): string {
    if (!data) return 'N/A';
    
    const keys = fieldPath.split('.');
    let value = data;
    
    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = value[key];
      } else {
        return 'N/A';
      }
    }
    
    return this.formatValue(value);
  }

  formatValue(value: any): string {
    if (value === null || value === undefined) {
      return 'N/A';
    }
    
    if (typeof value === 'object') {
      return JSON.stringify(value, null, 2);
    }
    
    return String(value);
  }

  formatPreviewData(data: any): string {
    if (!data) return 'No preview available';
    
    try {
      return JSON.stringify(data, null, 2);
    } catch (error) {
      return 'Preview unavailable';
    }
  }

  getCurrentVersionData(): any {
    return this.conflictData?.message1?.data || {};
  }

  getSelectedOptionData(): any {
    if (!this.selectedOptionId || !this.conflictData) {
      return null;
    }
    
    const selectedOption = this.conflictData.options.find(opt => opt.id === this.selectedOptionId);
    return selectedOption?.previewData || null;
  }
}