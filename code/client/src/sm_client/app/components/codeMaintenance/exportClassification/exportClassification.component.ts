import { RouterModule } from '@angular/router';// LINT_TAG 287957D12AE4B6E892168F72FF15867EF69523549349B4CBC634A3907194797B
'use strict';
import {ExportClassificationCommonController} from "./exportClassificationCommon.controller";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import {Component, Inject, OnDestroy, OnInit} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import MessageDialogBoxService from "../../messageDialogBox/messageDialogBox.service";
import {ExportClassificationDomain} from "./exportClassification.domain";
import {ExportClassificationService} from "./exportClassification.service";
import {AcExportClassificationSaveRequestDTO} from "src/sm_client/app/common/dataservice/dto/acExportClassificationSaveRequestDTO.model";

@Component({
    selector: 'export-classification',
    templateUrl: './exportClassification.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class ExportClassification extends ExportClassificationCommonController implements OnInit, OnDestroy{
    exportClassificationService: ExportClassificationService;
    angularDataService: AngularDataService;
    domain: ExportClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    vari: any[];
    constructor(exportClassificationService: ExportClassificationService, angularDataService: AngularDataService, navigationService : NavigationService,
                tipSharedService: TipSharedService, exportClassificationDomain: ExportClassificationDomain, messageDialogBoxService: MessageDialogBoxService) {
        super('exportClassification', angularDataService, navigationService, exportClassificationDomain, messageDialogBoxService, tipSharedService);
        this.exportClassificationService = exportClassificationService;
        this.domain = exportClassificationDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.exportClassificationService = exportClassificationService;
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
        let params : AcExportClassificationSaveRequestDTO = {
            "exportClassificationRecord": {
                ...record,
                RStatus: this.domain.newRecord ? 'A' : record.RStatus
            },
            "isNew":                      this.domain.newRecord,
            "isReactivating":             false
        };

        this.exportClassificationService.saveUpdateDeleteOrReactivateExportClassificationRecord(params)
            .subscribe(data => {
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                warningMessage = warningMessage.replace("%1%", this.getVariMessage('EXPORT_CLASSIFICATION'));
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.exportClassificationRecord) {
                let exportClassificationRecord = data.exportClassificationRecord;
                if (this.domain.newRecord) {
                    this.domain.originalGridData.push(exportClassificationRecord);
                    this.domain.gridDataResults.push(exportClassificationRecord);
                    this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1, exportClassificationRecord);
                    }
                    this.domain.gridDataResults[this.domain.currentRecordIndex] = exportClassificationRecord;
                }
                this.domain.currentSelectedRecord = exportClassificationRecord;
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
        warningMessage = warningMessage.replace("%1%", this.getVariMessage('EXPORT_CLASSIFICATION'));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params : AcExportClassificationSaveRequestDTO = {
                        "exportClassificationRecord": {
                            ...this.domain.currentSelectedRecord,
                            "RStatus": 'A'
                        },
                        "isNew":          false,
                        "isReactivating": true
                    };

                    this.exportClassificationService.saveUpdateDeleteOrReactivateExportClassificationRecord(params)
                        .subscribe(data => {
                        if (data.message) {
                            let warningMessage = this.getVariMessage(data.message);
                            warningMessage = warningMessage.replace("%1%", this.getVariMessage('EXPORT_CLASSIFICATION'));
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.removeFromGrid();
                        }
                    });
                }
            });
    }

    deleteSelectedRecord() {
        let params : AcExportClassificationSaveRequestDTO = {
            "exportClassificationRecord": {
                ...this.domain.currentSelectedRecord,
                "RStatus": 'I'
            },
            "isNew": false
        };

        this.exportClassificationService.saveUpdateDeleteOrReactivateExportClassificationRecord(params)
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
}
