import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitLetterDistributionDomain } from "./businessUnitLetterDistribution.domain";
import { BusinessUnitLetterDistributionService } from "./businessUnitLetterDistribution.service";
import { BusinessUnitLetterDistributionCommonController } from "./businessUnitLetterDistributionCommon.controller";

@Component({
    selector: 'business-unit-letter-distribution',
    templateUrl: './businessUnitLetterDistribution.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class BusinessUnitLetterDistributionComponent extends BusinessUnitLetterDistributionCommonController implements OnInit, OnDestroy {
    constructor(public businessUnitLetterDistributionService: BusinessUnitLetterDistributionService, public domain: 
        BusinessUnitLetterDistributionDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {

            super("businessUnitLetterDistribution",businessUnitLetterDistributionService, domain, businessSetupDomain, tipSharedService, router)

    }

    ngOnInit(): void {
        super.onInit();
        this.onConstructor();
        this.subscribeToEventQueueService(this.businessSetupDomain, 'UPDATE_LANG',  () => {
            this.vari = this.angularDataService.returnLanguage();
        });
      
        this.subscribeToEventQueueService(this.businessSetupDomain,"RECORD_CHANGED", () => {
            this.domain.clear();
            this.initializeComponent();
        } )
    }

    ngOnDestroy(): void {
        super.onDestroy();

    }

    onConstructor(): void {

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitautosampling") && this.name == 'businessUnitAutoSamplingController') {
            this.domain.clear();
        }      
        this.initializeComponent();
    }
}// Missing CommonModule export
