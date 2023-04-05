import { Component, Input } from '@angular/core';

@Component({
    selector: 'business-unit',
    templateUrl: './businessUnit.html'
})

export class BusinessUnitComponent {
    @Input() scope: any;

    constructor() {}
}