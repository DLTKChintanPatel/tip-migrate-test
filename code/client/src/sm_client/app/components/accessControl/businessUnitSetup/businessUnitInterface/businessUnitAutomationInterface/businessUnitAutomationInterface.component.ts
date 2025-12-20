import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../../businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "../../businessUnitSetupCommon.controller";
import { BusinessUnitAutomationInterfaceService } from "./businessUnitAutomationInterface.service";

@Component({
    selector: 'business-unit-automation-interface',
    templateUrl: './businessUnitAutomationInterface.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
})
export class BusinessUnitAutomationInterfaceComponent extends BusinessUnitSetupCommonController implements OnInit, OnDestroy {
   
    screenIsViewOnly: boolean;

    constructor(private businessUnitAutomationInterfaceService: BusinessUnitAutomationInterfaceService
        ,public domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService,
         businessUnitSetupService: BusinessUnitSetupService, router: Router) {

        super("businessUnitAutomationInterface", domain, tipSharedService, businessUnitSetupService, router);
    }
    ngOnInit(): void {
       super.onInit();
       
        this.loadData();

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.loadData();
        } );

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            this.loadData();
        } );

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData() {
        this.screenIsViewOnly = false;
        if (this.domain.currentBuRecord) {
            this.setScreenAcess();
        } else {
            this.screenIsViewOnly = true;
        }
    }

    setScreenAcess() {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
    }

    changeChildCheckboxes() {
        if (this.domain.currentBuRecord.autoProcessRiCertClose == "F") {
            this.domain.currentBuRecord.autoProcessRiCertNotPnF = "F";
            this.domain.currentBuRecord.autoProcessSupplierApproved = "F";
        }
    }
}// Missing CommonModule export
