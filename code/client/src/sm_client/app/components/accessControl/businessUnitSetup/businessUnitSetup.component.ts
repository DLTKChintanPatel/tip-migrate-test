import { AfterViewInit, Component, OnDestroy, OnInit } from "@angular/core";
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { CapitalizeDirective } from "src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive";
import { BusinessUnitSetupDomain } from "./businessUnitSetup.domain";
import { BusinessUnitSetupService } from "./businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "./businessUnitSetupCommon.controller";

@Component({
    selector: 'business-unit-setup',
    templateUrl: './businessUnitSetup.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        GridComponent,
        CapitalizeDirective
    ],
})
export class BusinessUnitSetupComponent extends BusinessUnitSetupCommonController implements OnInit, OnDestroy {

    gridGtHelper: GridHelper;

    constructor(businessUnitSetupService: BusinessUnitSetupService, domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {
        super("businessUnitSetup", domain, tipSharedService, businessUnitSetupService, router);
        super.activate();
    }
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}// Missing CommonModule export
