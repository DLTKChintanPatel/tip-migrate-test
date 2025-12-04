import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ApqReportsCommonController } from "./apqReportsCommon.controller";
import { ApqReportsDomain } from "./apqReports.domain";
import { ApqReportsService } from "./apqReports.service";

@Component({
    selector: 'apq-reports',
    templateUrl: './apqReports.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})

export class ApqReports extends ApqReportsCommonController implements OnInit, OnDestroy{
    domain: ApqReportsDomain;

    constructor(apqReportsService: ApqReportsService, apqReportsDomain: ApqReportsDomain,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("apqReports", apqReportsService, navigationService, apqReportsDomain, tipSharedService, router);

        this.domain = apqReportsDomain;

    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.supplierRestrictionObj = this.getSupplierRestrictionInformation();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}// Missing CommonModule export
