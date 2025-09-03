import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RskReportsCommonController } from "./rskReportsCommon.controller";
import { RskReportsDomain } from "./rskReports.domain";
import { RskReportsService } from "./rskReports.service";

@Component({
    selector: 'rsk-reports',
    templateUrl: './rskReports.html',
    standalone: false
})

export class RskReports extends RskReportsCommonController implements OnInit, OnDestroy{
    domain: RskReportsDomain;

    constructor(rskReportsService: RskReportsService, rskReportsDomain: RskReportsDomain,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("rskReports", rskReportsService, uiRouter, rskReportsDomain, tipSharedService);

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
}