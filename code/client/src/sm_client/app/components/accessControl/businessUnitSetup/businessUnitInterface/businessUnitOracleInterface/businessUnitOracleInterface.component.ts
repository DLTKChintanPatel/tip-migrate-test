import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipTrueFalseValueDirective } from "src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive";
import { BusinessUnitSetupDomain } from "../../businessUnitSetup.domain";
import { BusinessUnitSetupService } from "../../businessUnitSetup.service";
import { BusinessUnitSetupCommonController } from "../../businessUnitSetupCommon.controller";
import { BusinessUnitOracleInterfaceService } from "./businessUnitOracleInterface.service";

@Component({
    selector: 'business-unit-oracle-interface',
    templateUrl: './businessUnitOracleInterface.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],
})
export class BusinessUnitOracleInterfaceComponent extends BusinessUnitSetupCommonController implements OnInit, OnDestroy {
   
    screenIsViewOnly: boolean;
    enableWarehouseItemRelModified: boolean;
    mrpDispositionCode: {value: string, label: string}[];

    constructor(private businessUnitOracleInterfaceService: BusinessUnitOracleInterfaceService
        ,public domain: BusinessUnitSetupDomain, tipSharedService: TipSharedService,
         businessUnitSetupService: BusinessUnitSetupService, router: Router) {

        super("businessUnitOracleInterface", domain, tipSharedService, businessUnitSetupService, router);
    }
    ngOnInit(): void {
       super.onInit();

       this.loadData();
       this.mrpDispositionCode = [
           {
               "value": 'Reject',
               "label": this.vari[0].REJECT
           },
           {
               "value": 'Accept',
               "label": this.vari[0].ACCEPT
           }
       ];

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED',  ( ) => {
           this.loadData();
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA',  ( )  => {
           this.loadData();
        });

        this.subscribeToEventQueueService(this.domain,'RECORD_SAVED',  ()  => {
           this.enableWarehouseItemRelModified = false;
        });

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
        this.enableWarehouseItemRelModified = false;
    }

    setScreenAcess() {
        if (this.domain.accessType != "E" || this.domain.showBuHistory) {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = false;
        }
        this.screenIsViewOnly = !this.userData.menuAccessMap.ACtsAcBumInterface487 || this.userData.menuAccessMap.ACtsAcBumInterface487.accessType != 'E';
    }

    enableWarehouseItemRelChanged() {
        if (this.domain.currentBuRecord.enableWarehouseItemRel === 'T') {
            this.tipSharedService.messageDialogBoxService.show(this.vari[0].ACTIVATE_WAREHOUSE_ITEM_RELATION, this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.enableWarehouseItemRelModified = true;
                    this.dataModified();
                } else {
                    this.domain.currentBuRecord.enableWarehouseItemRel = 'F';
                }
            });
        } else {
            this.dataModified();
        }
    }
}// Missing CommonModule export
