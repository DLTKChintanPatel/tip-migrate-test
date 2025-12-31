import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ChangeDetectionStrategy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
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
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskReports extends RskReportsCommonController implements OnInit, OnDestroy {
    constructor(
        readonly rskReportsService: RskReportsService,
        readonly domain: RskReportsDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskReports", rskReportsService, navigationService, domain, tipSharedService, router);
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
