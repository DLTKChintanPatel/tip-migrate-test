import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../../businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "../../businessUnitSetupCommon.controller";
import { BusinessUnitOutboundInterfaceService } from "./businessUnitOutboundInterface.service";

@Component({
    selector: 'business-unit-outbound-interface',
    templateUrl: './businessUnitOutboundInterface.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
})
export class BusinessUnitOutboundInterfaceComponent extends BusinessUnitSetupCommonController implements OnInit, OnDestroy {
   
    screenIsViewOnly: boolean;
    sendCompleteInspectionEnabled: string;

    constructor(private businessUnitOutboundInterfaceService: BusinessUnitOutboundInterfaceService
        ,public domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService,
         businessUnitSetupService: BusinessUnitSetupService, router: Router) {

        super("businessUnitOutboundInterface", domain, tipSharedService, businessUnitSetupService, router);
    }
    ngOnInit(): void {
       super.onInit();
       
       this.sendCompleteInspectionEnabled = 'F';
       this.loadData();

       let self = this;
      this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
           self.loadData();
       } );

      this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
           self.loadData();
       } );

    }
    ngOnDestroy(): void {
        super.onDestroy();
    }

    loadData(): void {
        this.screenIsViewOnly = false;
        if (this.domain.currentBuRecord) {
            this.setScreenAcess();
        } else {
            this.screenIsViewOnly = true;
        }
        this.getSendCompleteInspectionEnabled();
    }

    getSendCompleteInspectionEnabled(): void {
        let params: BaseRequestDTO = {};
        this.sendCompleteInspectionEnabled = 'F';
        params.businessUnit = this.domain.currentBuRecord.businessUnit;
        this.businessUnitOutboundInterfaceService.getSendCompleteInspectionEnabled(params).subscribe(data => {
            if (data) {
                if (data.message && data.messageType == "ERROR") {
                    this.showWarningMessage(data.message);
                } else {
                    this.sendCompleteInspectionEnabled = 'F';
                    if (data.sendCompleteInspectionEnabled) {
                        this.sendCompleteInspectionEnabled = data.sendCompleteInspectionEnabled;
                    }
                    this.domain.currentBuRecord = data.businessUnitObj;
                }
            }
        });
    }

    showWarningMessage(message: string): Promise<string> {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    setScreenAcess(): void {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
    }

}// Missing CommonModule export
