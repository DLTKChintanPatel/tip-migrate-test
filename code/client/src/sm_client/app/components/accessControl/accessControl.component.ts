import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'access-control',
    templateUrl: './accessControl.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
})

export class AccessControlComponent {

    constructor() {}
}// Missing CommonModule export
