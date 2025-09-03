import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FindFormService } from '../findForm.service';

@Component({
  selector: 'find-form-button-row',
  templateUrl: './findFormButtonRow.html',
    standalone: true,
    imports: [
        CommonModule;
        FormsModule
    ]
})
export class FindFormButtonRowComponent {
    @Input() lang: any;
    @Input() forTab: string;
    @Input() isOkDisable: boolean;

    @Output() onCancelClicked = new EventEmitter();
    @Output() onClearClicked= new EventEmitter();
    @Output() onQueryClicked= new EventEmitter();
    @Output() onOkClicked= new EventEmitter();
    
    findFormService: FindFormService;
    
    constructor(findFormService: FindFormService) {
      this.findFormService = findFormService;
    }

    okClicked() {
      const gridInstance = this.findFormService.getGridInstance();
      if (gridInstance) {
        const selectedRows = gridInstance.getGridInstance().getSelectedRowsData();
        if (selectedRows && selectedRows.length > 0) {
          this.onOkClicked.emit();
        } else {
          this.onCancelClicked.emit();
        }
      } else {
        this.onCancelClicked.emit();
      }
    }

    queryClicked() {
		this.onQueryClicked.emit();
    }

    clearClicked() {
    	this.onClearClicked.emit();
    }

    cancelClicked() {
    	this.onCancelClicked.emit();
    }
}// Missing CommonModule export
