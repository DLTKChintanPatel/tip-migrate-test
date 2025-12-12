import { Component, EventEmitter, Input, Output, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FindFormService } from '../findForm.service';

@Component({
  selector: 'find-form-button-row',
  templateUrl: './findFormButtonRow.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class FindFormButtonRowComponent {
    lang = input<any>();
    @Input() forTab: string;
    @Input() isOkDisable: boolean;
    @Input() isTipTreeList: boolean = false;

    @Output() onCancelClicked = new EventEmitter();
    @Output() onClearClicked= new EventEmitter();
    @Output() onQueryClicked= new EventEmitter();
    @Output() onOkClicked= new EventEmitter();

    constructor() {

    }

    okClicked() {
      this.onOkClicked.emit();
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
}
