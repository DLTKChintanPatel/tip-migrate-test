import { Component, Input } from '@angular/core';

@Component({
    selector: 'password-mgmt',
    templateUrl: './passwordMgmt.html'
})

export class PasswordMgmtComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
