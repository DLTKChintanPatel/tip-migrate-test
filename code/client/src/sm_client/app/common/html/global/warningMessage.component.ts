import { Component, Input } from "@angular/core";

@Component({
    selector: 'warning-message',
    templateUrl: './warningMessage.html',
})

export class WarningMessage {
    @Input() scope: any;

    constructor() {

    }
}