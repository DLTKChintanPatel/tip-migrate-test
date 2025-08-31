// LINT_TAG F242A00F74344DAC240163BC47DB5F81D47B9B6AD940FDC3CF6BFE496BB6A15B
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ProjectFormViewService } from './projectFormView.service';
import { ProjectDomain } from 'src/sm_client/app/components/codeMaintenance/project/project.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { ProjectCommonController } from '../projectCommon.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { isNullOrEmpty} from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
	selector: 'project-form-view',
	templateUrl: './projectFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        DxCheckBoxModule,        FormsModule
    ],  })

  export class ProjectFormView extends ProjectCommonController implements OnInit, OnDestroy {
    projectFormViewService: ProjectFormViewService;
    angularDataService: AngularDataService;
    domain: ProjectDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any;
    vari: any[];
    readOnly: boolean;
    segmentRecord: any;
    viewOnly: boolean;
    dataChanged: boolean;
    focusId: string;
    constructor(projectFormViewService: ProjectFormViewService, angularDataService: AngularDataService,
        projectDomain: ProjectDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("projectFormView",projectFormViewService, angularDataService, messageDialogBoxService,navigationService, projectDomain, tipSharedService);
        this.projectFormViewService = projectFormViewService;
        this.angularDataService = angularDataService;
        this.domain = projectDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        let newProjectRecord = {
            "businessUnit":    this.userData.businessUnit,
            "appliesToFracas": false,
            "useProjMrbAppr":  false,
            "contractType":    '',
        };
        if (!this.domain.newRecord) {
            this.changeRecordTo(this.domain.currentSelectedRecord == null ? {} : this.domain.currentSelectedRecord);
        } else {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(newProjectRecord);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
        let newProjectRecord = {
            "businessUnit":    this.userData.businessUnit,
            "appliesToFracas": false,
            "useProjMrbAppr":  false,
            "contractType":    '',
        };
        this.subscribeToEventQueueService(this.domain, "PROJECT_RECORD_CHANGED", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "CREATE_PROJECT_RECORD", () => {
            this.changeRecordTo(newProjectRecord);
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_PROJECT_RECORD", () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });
        this.subscribeToEventQueueService(this.domain, "SAVE_PROJECT_CHANGES", () => {
            this.saveData();
        });
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (this.domain.newRecord == false &&
                (isNullOrEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.rStatus != 'A' ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    changeRecordTo(record) {
        this.record = lodash.cloneDeep(record);
    }

    validationCheck() {
        if (!this.record.project || this.record.project == '') {
            this.focusId = 'project';
            this.warningMessage = this.getVariMessage('PLEASE_ENTER_A_VALID_PROJECT_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "contract": {
                ...this.record,
                "appliesToFracas": this.record.appliesToFracas == true ? 'T' : 'F',
                "useProjMrbAppr":  this.record.useProjMrbAppr == true ? 'T' : 'F',
                "rStatus":         this.domain.newRecord ? 'A' : this.record.rStatus,
                "businessUnit": this.userData.businessUnit,
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit,
        };

        this.projectFormViewService.saveOrUpdateRecord(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.contract) {
                data.contract.appliesToFracas = data.contract.appliesToFracas == 'T' ? true : false;
                data.contract.useProjMrbAppr = data.contract.useProjMrbAppr == 'T' ? true : false;

                if (this.domain.newRecord == true) {
                    this.domain.originalGridData.push(data.contract);
                    this.domain.currentProjectGridResults.push(data.contract);
                    this.domain.currentRecordIndex = this.domain.currentProjectGridResults.length - 1;
                } else {
                    let index = this.domain.originalGridData.findIndex(row => row.project == this.domain.currentSelectedRecord.project && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
                    if (index != -1) {
                        this.domain.originalGridData[index] = data.contract;
                    }
                    this.domain.currentProjectGridResults[this.domain.currentRecordIndex] = data.contract;
                }

                this.record = data.contract;
                this.domain.currentSelectedRecord = data.contract;
                setTimeout(() => {
                    this.clearDomainFlags();
                }, 0);
            }
        });
    }

    warningModalClickOK() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = null;
        }
    }

    dateToFrmtDateDetailedWithoutAmPmValue(dateValue?: Date) {
        return dateToFrmtDateDetailedWithoutAmPm(dateValue);
    }
}
