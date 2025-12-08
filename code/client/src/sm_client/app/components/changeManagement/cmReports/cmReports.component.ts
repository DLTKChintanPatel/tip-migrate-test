import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmReportsCommonController } from "./cmReportsCommon.controller";
import { CmReportsDomain } from "./cmReports.domain";
import { CmReportsService } from "./cmReports.service";

@Component({
    selector: 'cm-reports',
    templateUrl: './cmReports.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})

export class CmReports extends CmReportsCommonController implements OnInit, OnDestroy{
    domain: CmReportsDomain;
    constructor(cmReportsService: CmReportsService, cmReportsDomain: CmReportsDomain,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("cmReports", cmReportsService, navigationService, cmReportsDomain, tipSharedService, router);

        this.domain = cmReportsDomain;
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
