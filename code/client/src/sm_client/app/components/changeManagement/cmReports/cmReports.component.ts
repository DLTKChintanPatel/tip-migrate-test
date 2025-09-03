import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CmReportsCommonController } from "./cmReportsCommon.controller";
import { CmReportsDomain } from "./cmReports.domain";
import { CmReportsService } from "./cmReports.service";

@Component({
    selector: 'cm-reports',
    templateUrl: './cmReports.html',
    standalone: false
})

export class CmReports extends CmReportsCommonController implements OnInit, OnDestroy{
    domain: CmReportsDomain;
    constructor(cmReportsService: CmReportsService, cmReportsDomain: CmReportsDomain,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("cmReports", cmReportsService, uiRouter, cmReportsDomain, tipSharedService);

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
}