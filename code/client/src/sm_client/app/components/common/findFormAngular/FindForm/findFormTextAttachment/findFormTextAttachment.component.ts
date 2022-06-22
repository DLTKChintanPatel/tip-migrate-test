import { Component, Input, Output, SimpleChanges, ViewChild } from '@angular/core';

@Component({
	selector: 'find-form-text-attachment',
	templateUrl: './findFormTextAttachment.html'
})
export class FindFormTextAttachmentComponent {
    @Input() lang: any;
    
    constructor() {
      
    }
}