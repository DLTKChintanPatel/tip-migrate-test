import { Component, Input } from '@angular/core';

@Component({
    selector: 'enable-language',
    templateUrl: './enableLanguage.html',
    standalone: false
})

export class EnableLanguageComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
