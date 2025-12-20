import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';

@Component({
    selector: 'change-language',
    templateUrl: './changeLanguage.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NgMultiSelectDropDownModule
    ]
})

export class ChangeLanguageComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
