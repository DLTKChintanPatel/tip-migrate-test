import { Component, Input } from "@angular/core";
import { CommonModule } from '@angular/common';

@Component({
    selector: 'clock-on-off-handler',
    templateUrl: './clockONOFFhandler.html',
    standalone: true;
    imports: [CommonModule]
})
export class ClockONOFFhandlerComponent {
    @Input() scope: any;

    constructor() {

    }
}
