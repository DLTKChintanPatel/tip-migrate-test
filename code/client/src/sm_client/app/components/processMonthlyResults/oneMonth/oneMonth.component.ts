import {Component, OnDestroy, OnInit} from '@angular/core';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ProcessMonthlyResultsDomain} from '../processMonthlyResults.domain';
import {ProcessMonthlyResultsCommonController} from "../processMonthlyResultsCommon.controller";

@Component({
    selector: 'pmr-one-month',
    templateUrl: './oneMonth.html',
    standalone: false
})
export class OneMonth extends ProcessMonthlyResultsCommonController implements OnInit, OnDestroy {
    domain: ProcessMonthlyResultsDomain;

    constructor( processMonthlyResultsDomain: ProcessMonthlyResultsDomain, tipSharedService: TipSharedService) {
        super("oneMonth", processMonthlyResultsDomain, tipSharedService);

        this.domain = processMonthlyResultsDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
