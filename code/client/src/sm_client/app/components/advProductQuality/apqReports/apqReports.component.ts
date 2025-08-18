import { Component, OnDestroy, OnInit } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../../../../../services/navigation.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ApqReportsCommonController } from "./apqReportsCommon.controller";
import { ApqReportsDomain } from "./apqReports.domain";
import { ApqReportsService } from "./apqReports.service";

@Component({
    selector: 'apq-reports',
    templateUrl: './apqReports.html',
})

export class ApqReports extends ApqReportsCommonController implements OnInit, OnDestroy{
    domain: ApqReportsDomain;

    constructor(apqReportsService: ApqReportsService, apqReportsDomain: ApqReportsDomain,
                navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("apqReports", apqReportsService, navigationService, apqReportsDomain, tipSharedService);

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
}