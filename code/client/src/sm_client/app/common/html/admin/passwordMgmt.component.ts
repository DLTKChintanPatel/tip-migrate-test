import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'password-mgmt',
    templateUrl: './passwordMgmt.html',
    standalone: true,
    imports: [
        CommonModule;
        FormsModule
    ]
})

export class PasswordMgmtComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
