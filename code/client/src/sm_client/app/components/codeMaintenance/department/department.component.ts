import { RouterModule } from '@angular/router';// LINT_TAG B27C8C99C31789C07032F7FB902016224C6199ED050AA586310DDA7AA75654F4
'use strict';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {DepartmentService} from "./department.service";
import {DepartmentDomain} from "./department.domain";
import {DepartmentCommonController} from "./departmentCommon.controller";
import {SaveCodeMaintenanceDepartmentListRequestDTO} from "src/sm_client/app/common/dataservice/dto/saveCodeMaintenanceDepartmentListRequestDTO.model";

@Component({
    selector: 'department',
    templateUrl: './department.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class Department extends DepartmentCommonController implements OnInit, OnDestroy {
    departmentService: DepartmentService;
    angularDataService: AngularDataService;
    domain: DepartmentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    constructor( departmentService: DepartmentService, angularDataService: AngularDataService, navigationService: NavigationService,
                tipSharedService: TipSharedService, departmentDomain: DepartmentDomain, messageDialogBoxService: MessageDialogBoxService) {
        super("department", angularDataService, navigationService, departmentDomain, messageDialogBoxService, tipSharedService);
        this.departmentService = departmentService;
        this.angularDataService = angularDataService;
        this.domain = departmentDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }

    ngOnInit() {
        super.onInit();
        this.setAccess();
        this.domain.onBusinessUnitUpdated(this.userData);

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', (event: any) => {
            this.saveData(event.payload.record);
        })
    }

    ngOnDestroy() {
        super.onDestroy();
    }

    triggerSave() {
        this.domain.dispatchEvent('VALIDATE_SAVE_DATA');
    }

    saveData(record) {
        let params : SaveCodeMaintenanceDepartmentListRequestDTO = {
            "departmentRecord": {
                ...record,
                "rstatus": this.domain.newRecord ? 'A' : record.rstatus
            },
            "isNew": this.domain.newRecord
        };

        this.departmentService.saveUpdateDeleteOrReactivateDepartmentRecord(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.getVariMessage('DEPARTMENT'));
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (data.departmentRecord) {
                    let departmentRecord = data.departmentRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(departmentRecord);
                        this.domain.gridDataResults.push(departmentRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, departmentRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = departmentRecord;
                    }
                    this.domain.currentSelectedRecord = departmentRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            });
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

    openDeleteConfirmModal() {
        this.warningMessage = this.getVariMessage("DELETE_RECORD_CONFIRM");
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.getVariMessage("REACTIVATE_CONFIRMATION_MESSAGE");
        warningMessage = warningMessage.replace("%1%", this.getVariMessage('DEPARTMENT'));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params : SaveCodeMaintenanceDepartmentListRequestDTO = {
                        "departmentRecord": {
                            ...this.domain.currentSelectedRecord,
                            "rstatus":           'A'
                        },
                        "isNew":          false,
                        "isReactivating": true
                    };

                    this.departmentService.saveUpdateDeleteOrReactivateDepartmentRecord(params)
                        .subscribe(data => {
                        if (data.message) {
                            let warningMessage = this.getVariMessage(data.message);
                            warningMessage = warningMessage.replace("%1%", this.getVariMessage('DEPARTMENT'));
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let params : SaveCodeMaintenanceDepartmentListRequestDTO = {
            "departmentRecord": {
                ...this.domain.currentSelectedRecord,
                "rstatus":           'I'
            },
            "isNew": false
        };

        this.departmentService.saveUpdateDeleteOrReactivateDepartmentRecord(params)
            .subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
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
}// Missing CommonModule export
