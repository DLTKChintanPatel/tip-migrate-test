import { Router, RouterModule } from '@angular/router';
import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitSrMonthlyResultDomain } from "./businessUnitSrMonthlyResult.domain";
import { BusinessUnitSrMonthlyResultService } from "./businessUnitSrMonthlyResult.service";
import { BusinessUnitSrMonthlyResultCommonController } from "./businessUnitSrMonthlyResultCommon.controller";

@Component({
    selector: 'business-unit-labor-data-sync',
    templateUrl: './businessUnitSrMonthlyResult.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class BusinessUnitSrMonthlyResultComponent extends BusinessUnitSrMonthlyResultCommonController implements OnInit, OnDestroy {

    constructor(public businessUnitSrMonthlyResultService: BusinessUnitSrMonthlyResultService, public domain: 
        BusinessUnitSrMonthlyResultDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {

            super("businessUnitSrMonthlyResult",businessUnitSrMonthlyResultService, domain, businessSetupDomain, tipSharedService, router)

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
