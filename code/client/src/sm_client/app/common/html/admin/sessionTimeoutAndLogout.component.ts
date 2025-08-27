import { Component, Input } from '@angular/core';

@Component({
    selector: 'session-timeout-and-logout',
    templateUrl: './sessionTimeoutAndLogout.html',
    standalone: true,
    imports: []
})

export class SessionTimeoutAndLogoutComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
