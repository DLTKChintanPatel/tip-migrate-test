import { Component } from '@angular/core';

@Component({
    selector: 'app-state',
    templateUrl: './app-state.html',
    standalone: false // FIXED: Angular 20 made components standalone by default, need to opt-out for NgModule declarations
})

export class AppStateComponent {

    constructor() {}
}// Missing CommonModule export
