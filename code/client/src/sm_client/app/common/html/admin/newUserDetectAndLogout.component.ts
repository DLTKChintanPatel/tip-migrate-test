import { Component, Input } from "@angular/core";
import { CommonModule } from '@angular/common';

@Component({
    selector: 'new-user-detect-and-logout',
    templateUrl: './newUserDetectAndLogout.html',
    standalone: true;
    imports: [CommonModule]
})
export class NewUserDetectAndLogoutComponent {
    @Input() scope: any;

    constructor() {

    }
}
