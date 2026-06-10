import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RskReportsCommonController } from "./rskReportsCommon.controller";
import { RskReportsDomain } from "./rskReports.domain";
import { RskReportsService } from "./rskReports.service";

@Component({
    selector: 'rsk-reports',
    templateUrl: './rskReports.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class RskReports extends RskReportsCommonController implements OnInit, OnDestroy{
    domain: RskReportsDomain;

    constructor(rskReportsService: RskReportsService, rskReportsDomain: RskReportsDomain,
                navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("rskReports", rskReportsService, navigationService, rskReportsDomain, tipSharedService, router);

        this.domain = rskReportsDomain;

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
