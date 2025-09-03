import {Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ProcessMonthlyResultsDomain} from '../processMonthlyResults.domain';
import {ProcessMonthlyResultsCommonController} from "../processMonthlyResultsCommon.controller";

@Component({
    selector: 'pmr-three-month',
    templateUrl: './threeMonth.html',
    standalone: true,
    imports: [
        CommonModule;
        FormsModule
    ]
})
export class ThreeMonth extends ProcessMonthlyResultsCommonController implements OnInit, OnDestroy {
    domain: ProcessMonthlyResultsDomain;

    constructor(processMonthlyResultsDomain: ProcessMonthlyResultsDomain, tipSharedService: TipSharedService) {
        super("threeMonth", processMonthlyResultsDomain, tipSharedService);

        this.domain = processMonthlyResultsDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
