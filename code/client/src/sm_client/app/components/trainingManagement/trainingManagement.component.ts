import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'training-management',
    templateUrl: './trainingManagement.html',
    standalone: true,
    imports: [RouterOutlet]
})

export class TrainingManagementComponent {

    constructor() {}
}// Missing CommonModule export
