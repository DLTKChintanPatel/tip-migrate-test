import { Component, OnDestroy, OnInit} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ProcessMonthlyResultsDomain} from '../processMonthlyResults.domain';
import {ProcessMonthlyResultsCommonController} from "../processMonthlyResultsCommon.controller";

@Component({
    selector: 'pmr-twelve-month',
    templateUrl: './twelveMonth.html',
    standalone: false
})
export class TwelveMonth extends ProcessMonthlyResultsCommonController implements OnInit, OnDestroy {
    domain: ProcessMonthlyResultsDomain;

    constructor(processMonthlyResultsDomain: ProcessMonthlyResultsDomain, tipSharedService: TipSharedService) {
        super("twelveMonth", processMonthlyResultsDomain, tipSharedService);

        this.domain = processMonthlyResultsDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
