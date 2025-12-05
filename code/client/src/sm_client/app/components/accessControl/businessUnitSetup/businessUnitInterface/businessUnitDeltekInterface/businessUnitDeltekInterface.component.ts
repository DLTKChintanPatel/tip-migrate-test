import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../../businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "../../businessUnitSetupCommon.controller";
import { BusinessUnitDeltekInterfaceService } from "./businessUnitDeltekInterface.service";

@Component({
    selector: 'business-unit-deltek-interface',
    templateUrl: './businessUnitDeltekInterface.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
})
export class BusinessUnitDeltekInterfaceComponent extends BusinessUnitSetupCommonController implements OnInit, OnDestroy {
   
    screenIsViewOnly: boolean;
    dispOptions: {value: string, label: string}[];
    serialAssignOptions: {value: string, label: string}[];

    constructor(private businessUnitDeltekInterfaceService: BusinessUnitDeltekInterfaceService
        ,public domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService,
         businessUnitSetupService: BusinessUnitSetupService, router: Router) {

        super("businessUnitDeltekInterface", domain, tipSharedService, businessUnitSetupService, router);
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

       this.dispOptions = [
           {
               "value": 'C',
               "label": this.vari[0].CREDIT_DUE
           },
           {
               "value": 'P',
               "label": this.vari[0].PAY_ANYWAY
           },
           { "value": 'R',
               "label": this.vari[0].REPAIR_REPLACE
           }
       ];
       this.serialAssignOptions = [
           {
               "value": 'Receipt',
               "label": this.vari[0].RECEIPT
           },
           {
               "value": 'Accept',
               "label": this.vari[0].ACCEPT
           }
       ];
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

}// Missing CommonModule export
