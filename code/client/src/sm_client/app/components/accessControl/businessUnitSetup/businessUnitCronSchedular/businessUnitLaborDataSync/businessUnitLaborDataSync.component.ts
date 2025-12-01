import { Component, OnInit, OnDestroy } from "@angular/core";
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitLaborDataSyncDomain } from "./businessUnitLaborDataSync.domain";
import { BusinessUnitLaborDataSyncService } from "./businessUnitLaborDataSync.service";
import { BusinessUnitLaborDataSyncCommonController } from "./businessUnitLaborDataSyncCommon.controller";

@Component({
    selector: 'business-unit-labor-data-sync',
    templateUrl: './businessUnitLaborDataSync.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
})
export class BusinessUnitLaborDataSyncComponent extends BusinessUnitLaborDataSyncCommonController implements OnInit, OnDestroy {

    constructor(public businessUnitLaborDataSyncService: BusinessUnitLaborDataSyncService, public domain: 
        BusinessUnitLaborDataSyncDomain, public businessSetupDomain: BusinessUnitSetupDomain, tipSharedService: TipSharedService, router: Router) {

            super("businessUnitLaborDataSync",businessUnitLaborDataSyncService, domain, businessSetupDomain, tipSharedService, router)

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
