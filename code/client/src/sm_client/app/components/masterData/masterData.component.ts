import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'master-data',
    templateUrl: './masterData.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],})

export class MasterDataComponent {

    constructor() {}
}// Missing CommonModule export
