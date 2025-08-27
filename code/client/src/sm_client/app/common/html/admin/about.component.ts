import { Component, Input } from '@angular/core';

@Component({
    selector: 'about',
    templateUrl: './about.html',
    standalone: true,
    imports: []
})

export class AboutComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
