import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DxCheckBoxModule } from 'devextreme-angular';

@Component({
    selector: 'password-mgmt',
    templateUrl: './passwordMgmt.html',
    styleUrls: ['./passwordMgmt.component.css'],
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule
    ]
})

export class PasswordMgmtComponent {
    @Input() scope: any;

    constructor() {}
}// Missing CommonModule export
