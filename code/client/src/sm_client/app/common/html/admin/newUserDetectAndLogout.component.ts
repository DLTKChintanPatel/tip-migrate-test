import { Component, Input } from "@angular/core";

@Component({
    selector: 'new-user-detect-and-logout',
    templateUrl: './newUserDetectAndLogout.html',
    standalone: true,
    imports: []
})

export class NewUserDetectAndLogoutComponent {
    @Input() scope: any;

    constructor() {

    }
}// Missing CommonModule export
