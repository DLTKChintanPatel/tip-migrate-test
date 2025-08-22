import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-state',
    templateUrl: './app-state.html',
    standalone: true,
    imports: [RouterOutlet]
})
export class AppStateComponent {

    constructor() {}
}
