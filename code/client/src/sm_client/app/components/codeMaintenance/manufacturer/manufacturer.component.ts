import { RouterModule } from '@angular/router';// LINT_TAG 9D53E193B1708C3EEB140E23D909F56EDDE8794D8A49EBA0BF85FB18FC273B51
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ManufacturerCommonController } from './manufacturerCommon.controller';
import { ManufacturerService } from './manufacturer.service';
import { ManufacturerDomain } from './manufacturer.domain';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';

@Component({
    selector: 'manufacturer',
    templateUrl: './manufacturer.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

export class Manufacturer extends ManufacturerCommonController implements OnInit, OnDestroy {
    manufacturerService: ManufacturerService;
    angularDataService: AngularDataService;
    domain: ManufacturerDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    confirmDelete: any;
    constructor(manufacturerService: ManufacturerService, angularDataService: AngularDataService,
        manufacturerDomain: ManufacturerDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService){
            super('manufacturer', angularDataService, navigationService, manufacturerDomain, tipSharedService);

            this.manufacturerService = manufacturerService;
            this.angularDataService = angularDataService;
            this.domain = manufacturerDomain;
            this.messageDialogBoxService = messageDialogBoxService;
            this.navigationService = navigationService;
            this.vari = this.angularDataService.languageObject;

            this.validateUnAuthorizedAccess("MDfrmManufacturer953", "NOT_AUTHORIZED");
            this.domain.screenReadOnly = this.userData.menuAccessMap.MDfrmManufacturer953.accessType == 'E' ? false : true;
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentManufacturerGridResults && this.domain.currentManufacturerGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentManufacturerGridResults && this.domain.currentManufacturerGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentManufacturerGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentManufacturerGridResults && this.domain.currentManufacturerGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentManufacturerGridResults && this.domain.currentManufacturerGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentManufacturerGridResults.length - 1;
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('MANUFACTURER_RECORD_CHANGED');
    }

    canAdd() {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable;
    }

    canDelete() {
        return !this.domain.screenReadOnly && this.domain.currentSelectedRecord && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canReactivate() {
        return !this.domain.screenReadOnly && this.domain.currentSelectedRecord && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentManufacturerGridResults.length && this.domain.currentRecordIndex != this.domain.currentManufacturerGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentManufacturerGridResults.length && this.domain.currentRecordIndex;
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.confirmDelete = this.deleteSelectedRecord;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord(false);
                }
        });
    }
    openReactiveConfirmModel() {
        let message = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        message = message.replace("%1%", this.vari[0].MANUFACTURER);
        this.warningMessage = message;
        this.confirmDelete = this.reactivateSelectedRecord;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSelectedRecord();
                }
            });
    }
    reactivateSelectedRecord() {
        this.deleteSelectedRecord(true);
    }

    deleteSelectedRecord(reactivate) {
        let params = {
            manufacturer: {
                ...this.domain.currentSelectedRecord,
                RStatus: reactivate ? 'A' : 'I'
            },
            businessUnit: this.userData.businessUnit,
            isNew:        false
        };

        this.manufacturerService.saveOrUpdateRecord(params).subscribe(data => {
            if (data?.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentManufacturerGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !lodash.isEqual(record, this.domain.currentSelectedRecord));
        if (this.domain.currentManufacturerGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.currentManufacturerGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentManufacturerGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.dispatchEvent('DELETE_MANUFACTURER_RECORD');
    }

    createNewManufacturer() {
        this.domain.newRecord = true;
        this.navToFormView();
        this.domain.dispatchEvent('CREATE_MANUFACTURER_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.domain.dispatchEvent('CANCEL_MANUFACTURER_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_MANUFACTURER_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
    }

    cleanup(eventType, transitionInfo) {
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
            case "tip:download":
                return false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}// Missing CommonModule export
