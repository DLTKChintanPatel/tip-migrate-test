import { Component, Input } from '@angular/core';

@Component({
    selector: 'session-timeout-and-logout',
    templateUrl: './sessionTimeoutAndLogout.html',
    standalone: false
})

export class SessionTimeoutAndLogoutComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
