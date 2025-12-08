import { RouterModule } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'code-maintenance',
    templateUrl: './codeMaintenance.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class CodeMaintenanceComponent {

    constructor() {}
}// Missing CommonModule export
