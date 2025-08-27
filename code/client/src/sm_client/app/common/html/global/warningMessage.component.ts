import { Component, Input } from "@angular/core";

@Component({
    selector: 'warning-message',
    templateUrl: './warningMessage.html',
    standalone: true,
    imports: []
})

export class WarningMessageComponent {
    @Input() scope: any;

    constructor() {

    }
}// Missing CommonModule export
