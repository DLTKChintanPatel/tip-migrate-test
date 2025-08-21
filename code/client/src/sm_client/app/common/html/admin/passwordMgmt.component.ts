import { Component, Input } from '@angular/core';

@Component({
    selector: 'password-mgmt',
    templateUrl: './passwordMgmt.html',
    standalone: false
})

export class PasswordMgmtComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
