import { RouterModule } from '@angular/router';// LINT_TAG 18EEC6A79354C90A99A0F0A2E9FC0AD01D7F79D39BD5BDF32D8D188EA0E617D4
'use strict';

import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import {CriteriaStatusService} from './criteriaStatus.service';
import {CriteriaStatusDomain} from './criteriaStatus.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { CriteriaStatusCommonController } from './criteriaStatusCommon.controller';
import { CriteriaStatusDeleteOrReactivateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/criteriaStatusDeleteOrReactivateRequestDTO.model';
@Component({
	selector: 'criteria-status',
    templateUrl: './criteriaStatus.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
export class CriteriaStatus extends CriteriaStatusCommonController implements OnInit, OnDestroy{
    criteriaStatusService: CriteriaStatusService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: CriteriaStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    readOnly: boolean;

    constructor(criteriaStatusService: CriteriaStatusService, angularDataService: AngularDataService,
        criteriaStatusDomain: CriteriaStatusDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("criteriaStatus", angularDataService, navigationService, criteriaStatusDomain, tipSharedService);

        this.domain = criteriaStatusDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.criteriaStatusService = criteriaStatusService;
        this.vari = this.angularDataService.returnLanguage();
        this.navigationService = navigationService;

        if (!tipSharedService.stateInfoService.getPreviousState().includes("app.codemaintenance.criteriastatus")) {
            this.domain.clear();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmCriteriaStatus953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmCriteriaStatus953 && this.userData.menuAccessMap.MDfrmCriteriaStatus953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit && this.domain.currentSelectedRecord.businessUnit != 'I') {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    allowNext() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.originalGridDataResults.length - 1 ) ) ? true : false;
    }

    allowPrev() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('CRITERIA_STATUS_RECORD_CHANGED');
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('I');
                }
            });
    }

    openReactiveConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.getVariMessage(this.vari[0].CRITERIA_STATUS));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('A');
                }
            });
    }

    deleteOrReactivateSelectedRecord(rStatus) {
        let params: CriteriaStatusDeleteOrReactivateRequestDTO = {
            "criteriaStatus": {
                ...this.domain.currentSelectedRecord
            },
            "businessUnit": this.domain.currentSelectedRecord.businessUnit
        };

        delete params.criteriaStatus.dateModified;
        params.criteriaStatus.RStatus = rStatus;

        this.criteriaStatusService.deleteOrReactivateCriteriaStatus(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message];
                warningMessage = warningMessage.replace("%1%", this.vari[0].CRITERIA_STATUS);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !lodash.isEqual(item, this.domain.currentSelectedRecord));
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.dispatchEvent('CRITERIA_STATUS_RECORD_CHANGED');
    }

    createNewCriteriaStatus() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.dispatchEvent('CRITERIA_STATUS_RECORD_CHANGED');
        this.navToFormViewTab();
    }

    cancelChanges() {
        this.clearFlags();
        this.domain.dispatchEvent('CRITERIA_STATUS_RECORD_CHANGED');
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_CRITERIA_STATUS_CHANGES');
    }

    disableReactivation() {
        return !(this.domain && this.domain.currentSelectedRecord && this.userData.menuAccessMap.MDfrmCriteriaStatus953 && this.userData.menuAccessMap.MDfrmCriteriaStatus953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit);
    }
}
