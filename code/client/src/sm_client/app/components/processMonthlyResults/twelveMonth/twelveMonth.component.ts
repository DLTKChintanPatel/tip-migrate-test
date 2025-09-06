import { Component, OnDestroy, OnInit} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {ProcessMonthlyResultsDomain} from '../processMonthlyResults.domain';
import {ProcessMonthlyResultsCommonController} from "../processMonthlyResultsCommon.controller";

@Component({
    selector: 'pmr-twelve-month',
    templateUrl: './twelveMonth.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class TwelveMonth extends ProcessMonthlyResultsCommonController implements OnInit, OnDestroy {
    domain: ProcessMonthlyResultsDomain;

    constructor(processMonthlyResultsDomain: ProcessMonthlyResultsDomain, tipSharedService: TipSharedService, protected router: Router) {
        super("twelveMonth", processMonthlyResultsDomain, tipSharedService, router);

        this.domain = processMonthlyResultsDomain;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
