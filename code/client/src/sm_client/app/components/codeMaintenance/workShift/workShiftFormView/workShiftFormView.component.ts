// LINT_TAG 194AF569F787C44AAD421FECC1943A5256496FF38E65CC302F25726F0BB2024
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {WorkShiftFormViewService} from './workShiftFormView.service';
import {WorkShiftCommonController} from "../workShiftCommon.controller";
import {AfterViewInit, Component, Inject, OnDestroy, OnInit, ViewChild} from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {WorkShiftDomain} from "../workShift.domain";
import MessageDialogBoxService from "../../../messageDialogBox/messageDialogBox.service";
import {WorkShiftUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/workShiftUpdateRequestDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import * as lodash from 'lodash';

@Component({
    selector: 'work-shift-form-view',
    templateUrl: './workShiftFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],})

export class WorkShiftFormView extends WorkShiftCommonController implements OnInit, OnDestroy{
    workShiftFormViewService: WorkShiftFormViewService;
    angularDataService: AngularDataService;
    domain: WorkShiftDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    record: any;
    constructor(workShiftFormViewService : WorkShiftFormViewService, angularDataService: AngularDataService, navigationService: NavigationService,
            tipSharedService: TipSharedService, workShiftDomain: WorkShiftDomain, messageDialogBoxService: MessageDialogBoxService) {
        super("workShiftFormView", angularDataService, navigationService, workShiftDomain, messageDialogBoxService, tipSharedService);
        this.workShiftFormViewService = workShiftFormViewService;
        this.domain = workShiftDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(this.getNewWorkShiftRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

    }

    ngOnInit() {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'WORK_SHIFT_RECORD_CHANGED', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, 'DELETE_WORK_SHIFT_RECORD', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, 'CANCEL_WORK_SHIFT_CHANGES', () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, 'CREATE_WORK_SHIFT_RECORD', () => {
            this.domain.recordEdited = true;
            this.domain.saveDataDisable = false;
            this.changeRecordTo(this.getNewWorkShiftRecord());
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_WORK_SHIFT_CHANGES', () => {
            this.saveData();
        });

    }

    ngOnDestroy() {
        super.onDestroy();
    }

    getNewWorkShiftRecord() {
        return {
            businessUnit: this.userData.businessUnit,
            revisedBy:    this.userData.loginId
        }
    }

    changeRecordTo(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
    }

    valueChanged() {
        this.recordIsEdited();
    }

    validationCheck() {
        if ( !this.record.workShift ) {
            let warningMessage = this.vari[0].ENTER_WORK_SHIFT;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params : WorkShiftUpdateRequestDTO = {
            "workShiftRecord": {
                ...this.record,
                "workShift":     this.record.workShift,
                "workShiftDesc": this.record.workShiftDesc,
                "rstatus":       this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "isNew":      this.domain.newRecord,
            "reactivate": false
        };

        if (this.domain.newRecord) {
            params.workShiftRecord = {
                ...params.workShiftRecord,
                "workShift": this.record.workShift
            };
        }

        this.workShiftFormViewService.saveOrUpdateRecord(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                let warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                //DUPLICATE_RECORD_IN_OTHER_BU
                warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_SHIFT);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.workShiftRecord) {
                if (!params.isNew) {
                    let workShiftRecord = lodash.cloneDeep(data.workShiftRecord);
                    let index = this.domain.originalGridData.findIndex(row => lodash.isEqual(row, this.domain.currentSelectedRecord));
                    if (index != -1) {
                        this.domain.originalGridData[index] = workShiftRecord;
                    }
                    if (lodash.isEqual(this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                        this.domain.currentWorkShiftGridResults[this.domain.currentRecordIndex] = workShiftRecord;
                    }
                    this.domain.currentSelectedRecord = workShiftRecord;
                    this.record = data.workShiftRecord;
                } else {
                    this.record = data.workShiftRecord;
                    this.domain.currentWorkShiftGridResults.push(lodash.cloneDeep(this.record)); 
                    this.domain.originalGridData.push(lodash.cloneDeep(this.record));
                    this.domain.currentSelectedRecord =lodash.cloneDeep(this.record);
                    this.domain.currentRecordIndex = this.domain.currentWorkShiftGridResults.length - 1;
                }
                this.clearDomainFlags();
            }
        });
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
