import { RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// TODO: Fix hlog import - import $log from "hlog";
import { WarehouseCommonController } from "./warehouseCommon.controller";
import { WarehouseDomain } from "./warehouse.domain";
import { WarehouseService } from "./warehouse.service";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { SaveWarehouseRecordRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveWarehouseRecordRequestDTO.model";
import { TabInfo } from "../genericCodeMaintenance/genericCodeMaintenance.types";

@Component({
    selector: 'warehouse',
    templateUrl: './warehouse.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class Warehouse extends WarehouseCommonController implements OnInit, OnDestroy{
    warehouseService: WarehouseService;
    angularDataService: AngularDataService;
    domain: WarehouseDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    showPartNumberRelation: boolean;

    constructor(warehouseService: WarehouseService, angularDataService: AngularDataService, warehouseDomain: WarehouseDomain,
                messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("warehouse", angularDataService, navigationService, warehouseDomain, tipSharedService);
        
        this.warehouseService = warehouseService;
        this.angularDataService = angularDataService;
        this.domain = warehouseDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;

        this.validateUnAuthorizedAccess("MDfrmWarehouse953", "NOT_AUTHORIZED");
        this.domain.readOnly = this.userData.menuAccessMap.MDfrmWarehouse953.accessType == 'E' ? false : true;
        this.showPartNumberRelation = (this.userData.businessUnitObj.enableWarehouseItemRel == 'T');
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    allowPrev() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults() && this.domain.getCurrentRecordIndex() > 0;
    }

    allowNext() {
        return this.domain && !this.domain.isRecordEdited() && this.domain.getCurrentGridResults()
            && this.domain.getCurrentRecordIndex() < this.domain.getCurrentGridResults().length - 1;
    }

    firstRecord() {
        this.domain.setCurrentRecordIndex(0);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    prevRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    nextRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() + 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    lastRecord() {
        this.domain.setCurrentRecordIndex(this.domain.getCurrentGridResults().length - 1);
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.dispatchEvent("RECORD_CHANGED");
    }

    createNewWarehouse() {
        this.domain.newRecord = true;
        this.navToTab('formview');
        this.domain.dispatchEvent("RECORD_CREATED");
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.YESNO).then((res: string) => {
            if (res == MESSAGE_DIALOG_BOX.YES) this.deleteSelectedRecord();
        })
    }

    deleteSelectedRecord() {
        let params : SaveWarehouseRecordRequestDTO= {
            "warehouseRecord": {
                ...this.domain.currentSelectedRecord,
                "costpointLeftpadRisn": this.domain.currentSelectedRecord.costpointLeftpadRisn ? 'T' : 'F',
                "reqBaanAutomation":    this.domain.currentSelectedRecord.reqBaanAutomation ? 'T' : 'F',
                "autoCompleteReceiver": this.domain.currentSelectedRecord.autoCompleteReceiver ? 'T' : 'F',
                "rstatus":              'I'
            },
            "isNew": false
        };

        this.warehouseService.deleteOrReactivateWarehouseRecord(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.getCurrentGridResults().splice(this.domain.getCurrentRecordIndex(), 1);
        this.domain.setOriginalGridData(this.domain.getOriginalGridData().filter((item) => item !== this.domain.getCurrentSelectedRecord()));
        if (this.domain.getCurrentGridResults().length == 0) {
            this.domain.setCurrentRecordIndex(0);
            this.domain.setCurrentSelectedRecord(null);
            this.navToTab('list');
        } else if (this.domain.getCurrentRecordIndex() == this.domain.getCurrentGridResults().length) {
            this.domain.setCurrentRecordIndex(this.domain.getCurrentRecordIndex() - 1);
        }
        this.setRecord(this.domain.getCurrentGridResults()[this.domain.getCurrentRecordIndex()]);
    }

    saveChanges() {
        this.domain.dispatchEvent("RECORD_SAVED");
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.dispatchEvent("CANCEL_CHANGES");
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].WAREHOUSE);
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "warehouseRecord": {
                            ...this.domain.currentSelectedRecord,
                            "costpointLeftpadRisn": this.domain.currentSelectedRecord.costpointLeftpadRisn ? 'T' : 'F',
                            "reqBaanAutomation":    this.domain.currentSelectedRecord.reqBaanAutomation ? 'T' : 'F',
                            "autoCompleteReceiver": this.domain.currentSelectedRecord.autoCompleteReceiver ? 'T' : 'F',
                            "rstatus":              'A'
                        },
                        "isNew": false
                    };

                    this.warehouseService.deleteOrReactivateWarehouseRecord(params).subscribe(data => {
                        if (data.message) {
                            let message = data.message;
                            this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK)
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    trackTabBy(index: number, item: TabInfo) {
		return item.url;
	}

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}// Missing CommonModule export
