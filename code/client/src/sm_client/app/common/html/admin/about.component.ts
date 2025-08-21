import { Component, Input } from '@angular/core';

@Component({
    selector: 'about',
    templateUrl: './about.html'
})

export class AboutComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
