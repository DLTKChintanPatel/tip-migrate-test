import { RouterModule } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'audit-administration',
    templateUrl: './auditAdministration.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule;
        FormsModule
    ]
})

export class AuditAdministrationComponent {

    constructor() {}
}// Missing CommonModule export
