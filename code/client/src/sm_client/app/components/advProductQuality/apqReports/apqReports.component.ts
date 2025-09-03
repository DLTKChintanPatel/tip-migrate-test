import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ApqReportsCommonController } from "./apqReportsCommon.controller";
import { ApqReportsDomain } from "./apqReports.domain";
import { ApqReportsService } from "./apqReports.service";

@Component({
    selector: 'apq-reports',
    templateUrl: './apqReports.html',
    standalone: false
})

export class ApqReports extends ApqReportsCommonController implements OnInit, OnDestroy{
    domain: ApqReportsDomain;

    constructor(apqReportsService: ApqReportsService, apqReportsDomain: ApqReportsDomain,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("apqReports", apqReportsService, uiRouter, apqReportsDomain, tipSharedService);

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