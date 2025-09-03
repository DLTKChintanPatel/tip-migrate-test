import { Component, Input } from "@angular/core";
import { CommonModule } from '@angular/common';

@Component({
    selector: 'warning-message',
    templateUrl: './warningMessage.html',
    standalone: true;
    imports: [CommonModule]
})
export class WarningMessageComponent {
    @Input() scope: any;

    constructor() {

    }
}
