import { Component, OnInit, OnDestroy } from "@angular/core";
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitPoDetailDomain } from "./businessUnitPoDetail.domain";
import { BusinessUnitPoDetailService } from "./businessUnitPoDetail.service";
import { BusinessUnitPoDetailCommonController } from "./businessUnitPoDetailCommon.controller";

@Component({
    selector: 'business-unit-po-detail',
    templateUrl: './businessUnitPoDetail.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class BusinessUnitPoDetailComponent extends BusinessUnitPoDetailCommonController implements OnInit, OnDestroy {

    constructor(public businessUnitPoDetailService: BusinessUnitPoDetailService, public domain: 
        BusinessUnitPoDetailDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {

            super("businessUnitPoDetail",businessUnitPoDetailService, domain, businessSetupDomain, tipSharedService, router)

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
