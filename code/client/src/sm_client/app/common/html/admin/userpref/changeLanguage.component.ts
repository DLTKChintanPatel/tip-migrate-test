import { Component, Input } from '@angular/core';

@Component({
    selector: 'change-language',
    templateUrl: './changeLanguage.html',
    standalone: false
})

export class ChangeLanguageComponent {
    @Input() scope: any;

    constructor() {}
}