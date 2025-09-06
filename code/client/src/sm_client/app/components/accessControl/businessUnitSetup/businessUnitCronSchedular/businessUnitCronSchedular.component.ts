import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "../businessUnitSetupCommon.controller";
import { BusinessUnitCronSchedularService } from "./businessUnitCronSchedular.service";

@Component({
    selector: 'business-unit-cron-schedular',
    templateUrl: './businessUnitCronSchedular.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class BusinessUnitCronSchedularComponent extends BusinessUnitSetupCommonController implements OnInit, OnDestroy {

    constructor(businessUnitCronSchedularService: BusinessUnitCronSchedularService,public domain:
        BusinessUnitSetupDomain, tipSharedService:TipSharedService, 
        businessUnitSetupService: BusinessUnitSetupService, router: Router) {
        super("businessUnitCronSchedular", domain, tipSharedService, businessUnitSetupService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
        
    }

    showLaborDataSyncTab() {
        this.userData = this.angularDataService.getUser().getUserData();
        let sendLaborChargingDataExt = lodash.get(this.userData, 'businessUnitObj.gBusinessUnitExt.sendLaborChargingDataExt', null);
        return sendLaborChargingDataExt == 'T';
    }
}// Missing CommonModule export
