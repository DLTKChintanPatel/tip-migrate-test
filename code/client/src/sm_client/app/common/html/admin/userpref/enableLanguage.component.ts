import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';

@Component({
    selector: 'enable-language',
    templateUrl: './enableLanguage.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule;
        NgMultiSelectDropDownModule
    ]
})

export class EnableLanguageComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
