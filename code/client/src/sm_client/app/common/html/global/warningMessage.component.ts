import { Component, Input } from "@angular/core";

@Component({
    selector: 'warning-message',
    templateUrl: './warningMessage.html',
    standalone: false
})

export class WarningMessageComponent {
    @Input() scope: any;

    constructor() {

    }
}// Missing CommonModule export
