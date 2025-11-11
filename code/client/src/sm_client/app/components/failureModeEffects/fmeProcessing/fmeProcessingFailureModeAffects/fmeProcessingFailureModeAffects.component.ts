'use strict';
import { Component, OnInit } from "@angular/core";
import { StateService } from "@uirouter/angular";

@Component({
    selector: 'fme-processing-failure-mode-affects',
    templateUrl: './fmeProcessingFailureModeAffects.html'
})
export class FmeProcessingFailureModeAffectsComponent implements OnInit {
    fmeRecord: any;
    vari: any[] = [];

    constructor(
        private $state: StateService
    ) {}

    ngOnInit() {
        // Get parent component data
        const parent = this.$state.params;
        this.fmeRecord = parent.fmeRecord;
        this.vari = parent.vari || [{}];
    }
}
