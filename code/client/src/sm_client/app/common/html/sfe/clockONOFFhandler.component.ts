import { Component, Input } from "@angular/core";

@Component({
    selector: 'clock-on-off-handler',
    templateUrl: './clockONOFFhandler.html',
    standalone: false
})
export class ClockONOFFhandlerComponent {
    @Input() scope: any;

    constructor() {

    }
}// Missing CommonModule export
