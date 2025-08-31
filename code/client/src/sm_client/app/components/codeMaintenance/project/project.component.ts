import { RouterModule } from '@angular/router';// LINT_TAG F9B2A055E96A8FB3BA25669921C9FEB40EB4BF04D4FA7FB96E7C83F74EF5D63D
'use strict';

import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ProjectDomain } from 'src/sm_client/app/components/codeMaintenance/project/project.domain';
import {ProjectService} from './project.service';
import { ProjectCommonController } from './projectCommon.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'project',
    templateUrl: './project.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
  export class Project extends ProjectCommonController implements OnInit, OnDestroy  {
    projectService: ProjectService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: ProjectDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    readOnly: boolean;
    constructor(projectService: ProjectService, angularDataService: AngularDataService,
        projectDomain: ProjectDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService : NavigationService, tipSharedService: TipSharedService) {
            super("project", projectService,angularDataService,messageDialogBoxService, navigationService, projectDomain, tipSharedService);
        this.domain = projectDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.projectService = projectService;
        this.vari = this.angularDataService.returnLanguage();

        this.domain.screenReadOnly = true;
        this.validateUnAuthorizedAccess("MDfrmProject953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap["MDfrmProject953"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentProjectGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentProjectGridResults && this.domain.currentProjectGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentProjectGridResults.length - 1;
            this.setRecord(this.domain.currentProjectGridResults[this.domain.currentRecordIndex]);
        }
    }

    canAdd() {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !isNullOrEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canReactivate() {
        return !this.domain.screenReadOnly && !isNullOrEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.currentProjectGridResults.length && this.domain.currentRecordIndex != this.domain.currentProjectGridResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.currentProjectGridResults.length && this.domain.currentRecordIndex;
    }

    openDeleteConfirmModal() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.getVariMessage('REACTIVATE_CONFIRMATION_MESSAGE');
        warningMessage = warningMessage.replace("%1%", this.getVariMessage('PROJECT_CODE'));
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord(true);
            }
        });
    }

    deleteSelectedRecord(reactivate?) {
        let params = {
            "contract": {
                ...this.domain.currentSelectedRecord,
                "appliesToFracas": this.domain.currentSelectedRecord.appliesToFracas == true ? 'T' : 'F',
                "useProjMrbAppr":  this.domain.currentSelectedRecord.useProjMrbAppr == true ? 'T' : 'F',
                "rStatus":         reactivate ? 'A' : 'I',
                "businessUnit": this.userData.businessUnit,
            },
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
        };

        this.projectService.saveOrUpdateRecord(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.findIndex(row => row.project == this.domain.currentSelectedRecord.project && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }

        if (this.domain.currentProjectGridResults.length > 0) {
            index = this.domain.currentProjectGridResults.findIndex(row => row.project == this.domain.currentSelectedRecord.project && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
            if (index != -1) {
                this.domain.currentProjectGridResults.splice(index, 1);
            }
            this.domain.currentRecordIndex = index;
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            } else {
                this.domain.currentRecordIndex = 0;
            }
            this.domain.currentSelectedRecord = this.domain.currentProjectGridResults[this.domain.currentRecordIndex];
            this.domain.dispatchEvent('DELETE_PROJECT_RECORD');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.navigationService.goToState('app.codemaintenance.project.projectquery');
        }
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.domain.dispatchEvent('CANCEL_PROJECT_CHANGES');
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
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
}
