'use strict';
import $log from 'hlog';
import { ActionCommonController } from '../actionCommon.controller';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { ActionFormViewService } from './actionFormView.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { ActionDomain } from '../action.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {UIRouter} from '@uirouter/angular';
import lodash from "lodash";
import { GActionCodes } from 'src/sm_client/app/common/dataservice/domain/gActionCodes.model';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';

@Component({
	selector: 'action-form-view',
	templateUrl: './actionFormView.html'
})
export class ActionFormView extends ActionCommonController implements OnInit, OnDestroy {
    actionFormViewService: ActionFormViewService;
    domain: ActionDomain;
    record: GActionCodes;
    messageDialogBoxService: MessageDialogBoxService;
    isReplacementActionValue: boolean;

    constructor(actionFormViewService: ActionFormViewService, dataService: DataService, 
        actionDomain: ActionDomain, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("actionFormView", dataService, uiRouter, actionDomain, rootScope);
        
        this.actionFormViewService = actionFormViewService;
        this.domain = actionDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewActionRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "ACTION_RECORD_CHANGED", () => {
            this.recordChanging = true;
            if (this.domain.newRecord) {
                this.changeRecordTo(this.getNewActionRecord());
            } else {
                this.changeRecordTo(this.domain.currentSelectedRecord);
            }
        });
        this.subscribeToEventQueueService(this.domain, "SAVE_ACTION_CHANGES", () => {
            this.saveData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    changeRecordTo(record) {
        this.record = lodash.cloneDeep(record);
        if (this.userData.menuAccessMap.MDfrmAction953 && this.userData.menuAccessMap.MDfrmAction953.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit) {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
        record.dateRevised = dateToFrmtDateDetailedWithoutAmPm(record.dateRevised);
        let newIsReplacementActionValue = record.isReplacementAction == "T";
        if (this.isReplacementActionValue == newIsReplacementActionValue) {
            this.recordChanging = false;
        }
        this.isReplacementActionValue = newIsReplacementActionValue;
    }

    getNewActionRecord() {
        return {
            "businessUnit": this.userData.businessUnit,
            "rstatus":      'A'
        };
    }

    validationCheck() {
        if (!this.record.actionCode || !this.record.actionCode.trim()) {
            this.messageDialogBoxService.show(this.vari[0].MISSING_ACTION_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#actionCode').focus();
            });
            return true;
        } else if (!this.record.actionCodeDesc || !this.record.actionCodeDesc.trim()) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#actionCodeDesc').focus();
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        this.record.isReplacementAction = this.isReplacementActionValue ? "T" : "F";
        let params = {
            "actionCode": {
                ...this.record
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit
        };

        this.actionFormViewService.saveOrUpdateActionCode(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].ACTION);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#actionCode').focus();
                });
            } else if (data.actionCode) {
                this.domain.currentSelectedRecord = data.actionCode;
                let index = this.domain.originalGridData.findIndex(item => item.actionCode == this.domain.currentSelectedRecord.actionCode);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.actionCode == this.domain.currentSelectedRecord.actionCode);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.clearFlags();
                this.domain.dispatchEvent('ACTION_RECORD_CHANGED');
            }
        });
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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

    formatDate() {

    }
}
