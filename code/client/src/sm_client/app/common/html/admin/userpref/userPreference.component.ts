import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'user-preference',
    templateUrl: './userPreference.html',
    standalone: true;
    imports: [
        CommonModule,
        FormsModule,
    ]
})

export class UserPreferenceComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
