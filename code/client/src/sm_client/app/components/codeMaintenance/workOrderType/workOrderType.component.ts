import { RouterModule } from '@angular/router';// LINT_TAG B023FA4577D5A4E513BF299B7BC847F5ECAF6F59F2950033E14787DC3939D894
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {WorkOrderTypeCommonController} from "./workOrderTypeCommon.controller";
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {WorkOrderTypeService} from "./workOrderType.service";
import {WorkOrderTypeDomain} from "./workOrderType.domain";
import {WorkOrderTypeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/workOrderTypeUpdateRequestDTO.model";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'work-order-type',
    templateUrl: './workOrderType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class WorkOrderType extends WorkOrderTypeCommonController implements OnInit, OnDestroy {
    workOrderTypeService: WorkOrderTypeService
    angularDataService: AngularDataService;
    domain: WorkOrderTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    constructor(workOrderTypeService: WorkOrderTypeService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, workOrderTypeDomain: WorkOrderTypeDomain, messageDialogBoxService: MessageDialogBoxService) {
        super('workOrderType', angularDataService, navigationService, workOrderTypeDomain,  messageDialogBoxService, tipSharedService);
        this.workOrderTypeService = workOrderTypeService;
        this.angularDataService = angularDataService;
        this.domain = workOrderTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();

    }

    ngOnInit() {
        super.onInit();
        this.setAccess();
        this.domain.onBusinessUnitUpdated(this.userData);

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', (event: any) => {
            this.saveData(event.payload);
        })
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('VALIDATE_SAVE_DATA');
    }

    saveData(record) {
        let params : WorkOrderTypeUpdateRequestDTO = {
            "isNew":        this.domain.newRecord,
            "workRecord":   record,
            "businessUnit": this.userData.businessUnit
        };

        this.workOrderTypeService.saveUpdateWorkOrderType( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateWorkOrderType: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let workRecord = data.workRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(workRecord);
                        this.domain.gridDataResults.push(workRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, workRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = workRecord;
                    }
                    this.domain.currentSelectedRecord = workRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    cancelData() {
        if (this.domain.newRecord) {
            if (this.domain.currentSelectedRecord) {
                this.domain.saveCancel();
                this.domain.dispatchEvent('CANCEL_DATA');
            } else {
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        } else {
            this.domain.saveCancel();
            this.domain.dispatchEvent('CANCEL_DATA');
        }
    }

    createNewSegment() {
        this.domain.createRecord();
        this.navToFormViewTab();
        this.domain.dispatchEvent('CREATE_DATA');
    }

    triggerDelete() {
        this.warningMessage = this.getVariMessage("DELETE_RECORD_CONFIRM");
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSegment();
                }
            });
    }

    deleteSegment() {
        let params : WorkOrderTypeUpdateRequestDTO = {
            "isNew":        false,
            "workRecord":   this.domain.currentSelectedRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.workRecord.RStatus = "I";

        this.workOrderTypeService.saveUpdateWorkOrderType( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateWorkOrderType: ', data );
                if ( data.message ) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            } );
    }

    reactivateSegment() {
        let warningMessage = this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE");
        warningMessage = warningMessage.replace("%1%", this.getVariMessage('WORK_ORDER_TYPE'));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params : WorkOrderTypeUpdateRequestDTO = {
                        "isNew":        false,
                        "workRecord":   this.domain.currentSelectedRecord,
                        "businessUnit": this.userData.businessUnit
                    };
                    params.workRecord.RStatus = "A";

                    this.workOrderTypeService.saveUpdateWorkOrderType( params )
                        .subscribe( data => {
                            // TODO: Fix hlog usage - $log.info( 'saveUpdateWorkOrderType: ', data );
                            if ( data.message ) {
                                let warningMessage = this.getVariMessage(data.message);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.removeFromGrid();
                            }
                        } );
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.domain.dispatchEvent('DELETE_DATA');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToQueryTab();
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.gridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1;
    }
}
