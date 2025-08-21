import { Component, Input } from '@angular/core';

@Component({
    selector: 'change-language',
    templateUrl: './changeLanguage.html'
})

export class ChangeLanguageComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
