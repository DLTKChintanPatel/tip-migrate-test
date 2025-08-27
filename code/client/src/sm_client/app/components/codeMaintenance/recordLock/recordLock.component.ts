// LINT_TAG 8EDDDE5738A5B1205524B7B804EE72E8972F6A18850FB6494EF928B80201096F
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { RouterModule } from '@angular/router';
import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { RecordLockCommonController } from './recordLockCommon.controller';
import { RecordLockService } from './recordLock.service';
import { RecordLockDomain } from './recordLock.domain';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'record-lock',
    templateUrl: './recordLock.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class RecordLock extends RecordLockCommonController implements OnInit, OnDestroy {
    recordLockService: RecordLockService;
    angularDataService: AngularDataService;
    domain: RecordLockDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    confirmDelete: any;
    constructor(recordLockService: RecordLockService, angularDataService: AngularDataService,
        recordLockDomain: RecordLockDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService){
            super('recordLock', angularDataService, navigationService, recordLockDomain, tipSharedService);

            this.recordLockService = recordLockService;
            this.angularDataService = angularDataService;
            this.domain = recordLockDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.navigationService = navigationService;
            this.vari = this.angularDataService.languageObject;

            this.domain.readOnly = this.userData.menuAccessMap.ACfrmGLockFile326.accessType == 'E' ? false : true;

            if (!this.tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.recordlock")) {
                this.domain.clear();
            }

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord() {
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentRecordLockGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentRecordLockGridResults && this.domain.currentRecordLockGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentRecordLockGridResults.length - 1;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.currentRecordLockGridResults.length || this.domain.currentRecordIndex == this.domain.currentRecordLockGridResults.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.currentRecordLockGridResults.length || !this.domain.currentRecordIndex || this.domain.currentRecordIndex == 0;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_LOCK_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0]['DELETE_RECORD_CONFIRM'];
        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        let params = {
            "recordLock": {
                ...this.domain.currentSelectedRecord
            }
        };

        this.recordLockService.deleteRecordLock(params).subscribe(data => {
            if (data?.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
                this.domain.dispatchEvent('DELETE_DATA');
            }
        });
    }

    removeFromGrid() {
        this.domain.currentRecordLockGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !lodash.isEqual(record, this.domain.currentSelectedRecord));
        if (this.domain.currentRecordLockGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.currentRecordLockGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentRecordLockGridResults[this.domain.currentRecordIndex]);
        }
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.domain.dispatchEvent('CANCEL_RECORD_LOCK_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_RECORD_LOCK_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
}
