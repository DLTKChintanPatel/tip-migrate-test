import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'about',
    templateUrl: './about.html',
    standalone: true,
    imports: [CommonModule]
})
export class AboutComponent {
    @Input() scope: any;

    constructor() {}
}
