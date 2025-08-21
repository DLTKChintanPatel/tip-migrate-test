import { Component, Input } from '@angular/core';

@Component({
    selector: 'user-preference',
    templateUrl: './userPreference.html',
    standalone: false
})

export class UserPreferenceComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
