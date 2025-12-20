import { RouterModule } from '@angular/router';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'supplier-management',
    templateUrl: './supplierManagement.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],})

export class SupplierManagementComponent {

    constructor() {}
}// Missing CommonModule export
