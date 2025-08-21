import { Component, OnDestroy, OnInit } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitLetterDistributionDomain } from "./businessUnitLetterDistribution.domain";
import { BusinessUnitLetterDistributionService } from "./businessUnitLetterDistribution.service";
import { BusinessUnitLetterDistributionCommonController } from "./businessUnitLetterDistributionCommon.controller";

@Component({
    selector: 'business-unit-letter-distribution',
    templateUrl: './businessUnitLetterDistribution.html',
    standalone: false
})
export class BusinessUnitLetterDistributionComponent extends BusinessUnitLetterDistributionCommonController implements OnInit, OnDestroy {
    constructor(public businessUnitLetterDistributionService: BusinessUnitLetterDistributionService, public domain: 
        BusinessUnitLetterDistributionDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService) {

            super("businessUnitLetterDistribution",businessUnitLetterDistributionService, domain, businessSetupDomain, tipSharedService)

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

        if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling") && this.name == 'businessUnitAutoSamplingController') {
            this.domain.clear();
        }      
        this.initializeComponent();
    }
}// Missing CommonModule export
