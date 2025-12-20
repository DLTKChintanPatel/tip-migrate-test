import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitEmailIntegrationDomain } from "./businessUnitEmailIntegration.domain";
import { BusinessUnitEmailIntegrationService } from "./businessUnitEmailIntegration.service";
import { BusinessUnitEmailIntegrationCommonController } from "./businessUnitEmailIntegrationCommon.controller";

@Component({
    selector: 'business-unit-email-integration',
    templateUrl: './businessUnitEmailIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class BusinessUnitEmailIntegrationComponent extends BusinessUnitEmailIntegrationCommonController 
implements OnInit, OnDestroy {

    constructor(private businessUnitEmailIntegrationService: BusinessUnitEmailIntegrationService,
        public domain: BusinessUnitEmailIntegrationDomain,public businessSetupDomain: BusinessUnitSetupDomain,
        tipSharedService: TipSharedService, router: Router) {

        super("businessUnitEmailIntegration", domain, businessSetupDomain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        super.activate();
    }

}// Missing CommonModule export
