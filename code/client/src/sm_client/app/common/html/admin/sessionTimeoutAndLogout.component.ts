import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'session-timeout-and-logout',
    templateUrl: './sessionTimeoutAndLogout.html',
    standalone: true,
    imports: [CommonModule]
})
export class SessionTimeoutAndLogoutComponent {
    @Input() scope: any;

    constructor() {}
}
