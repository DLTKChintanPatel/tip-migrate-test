import { Component, Input } from "@angular/core";

@Component({
    selector: 'new-user-detect-and-logout',
    templateUrl: './newUserAndLogout.html',
})

export class NewUserAndLogout {
    @Input() scope: any;

    constructor() {

    }
}