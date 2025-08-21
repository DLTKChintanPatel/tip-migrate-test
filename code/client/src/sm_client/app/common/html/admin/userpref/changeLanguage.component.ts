import { Component, Input } from '@angular/core';

@Component({
    selector: 'change-language',
    templateUrl: './changeLanguage.html',
    standalone: false // FIXED: Angular 20 made components standalone by default, need to opt-out for NgModule declarations
})

export class ChangeLanguageComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
