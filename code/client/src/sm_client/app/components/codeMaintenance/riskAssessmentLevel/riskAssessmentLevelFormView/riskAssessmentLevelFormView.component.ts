// LINT_TAG 66B0E0ED07722A306DB2B10EC917E84D2F6B9AC0D21E83AB31EF0DF2582AE865
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GRiskAssessmentLevel } from 'src/sm_client/app/common/dataservice/domain/gRiskAssessmentLevel.model';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { RiskAssessmentLevelDomain } from '../riskAssessmentLevel.domain';
import { RiskAssessmentLevelCommonController } from '../riskAssessmentLevelCommon.controller';
import { RiskAssessmentLevelFormViewService } from './riskAssessmentLevelFormView.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'risk-assessment-level-form-view',
    templateUrl: './riskAssessmentLevelFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],  })
export class RiskAssessmentLevelFormView extends RiskAssessmentLevelCommonController implements OnInit, OnDestroy {
    riskAssessmentLevelFormViewService: RiskAssessmentLevelFormViewService;
    dataSerice: AngularDataService;
    domain: RiskAssessmentLevelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    redirectToState: string;
    segmentRecord: GRiskAssessmentLevel;
    screenIsViewOnly: boolean;
    isNew: any;
    dataChanged: boolean;

    constructor(riskAssessmentLevelFormViewService: RiskAssessmentLevelFormViewService, angularDataService: AngularDataService, riskAssessmentLevelDomain: RiskAssessmentLevelDomain,
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('riskAssessmentLevelFormView', angularDataService, navigationService, riskAssessmentLevelDomain, tipSharedService);
        this.riskAssessmentLevelFormViewService = riskAssessmentLevelFormViewService;
        this.angularDataService = angularDataService;
        this.domain = riskAssessmentLevelDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        if (this.domain.newRecord) {
            this.initNew();
        } else {
            this.loadData();
            this.setUserAccess();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            this.loadData();
            this.setUserAccess();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", (event) => {
            if (!this.segmentRecord.riskAssessmentLevel || this.segmentRecord.riskAssessmentLevel === '') {
                let warningMessage = this.vari[0].PLEASE_ENTER_RISK_ASSESSMENT_LEVEL;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.saveFormData();
                console.log('save: ' + 'riskAssessmentLevelFormView');
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", (event) => {
            this.cancelChanges();
        });
        
        this.subscribeToEventQueueService(this.domain, "CREATE_RECORD", (event) => {
            this.initNew();
        });
        
        this.subscribeToEventQueueService(this.domain, "DELETE_RECORD", (event) => {
            this.segmentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setUserAccess() {
        if (this.domain.activeQuery) {
            this.screenIsViewOnly = false;
            if (this.segmentRecord && !this.isNotAnEmptyRecord(this.segmentRecord)) {
                this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = this.screenIsViewOnly ? true : false;
            } else {
                // empty record
                this.domain.deleteDisable = true;
                if (this.isNew) {
                    this.screenIsViewOnly = false;
                    this.domain.createNewDisable = true;
                } else {
                    this.screenIsViewOnly = true;
                    this.domain.createNewDisable = false;
                }
            }

            if (this.domain.viewOnly) {
                this.screenIsViewOnly = true;
            }
        } else {
            this.screenIsViewOnly = true;
            this.domain.createNewDisable = true;
            this.domain.deleteDisable = true;
            this.domain.saveDataDisable = true;
        }
    }

    saveRecord(record) {
        let idx = this.domain.getCurrentRiskAssessmentLevelGridResults().findIndex( function(elem) {
            return (elem.riskAssessmentLevel == record.riskAssessmentLevel && elem.businessUnit == record.businessUnit);
        });
        let params = lodash.cloneDeep(record);
        params.isDeleted = false;
        params.reactivating = false;
        return this.riskAssessmentLevelFormViewService.saveRiskAssessmentLevelData(params)
            .toPromise()
            .then( data => {
                // TODO: Fix hlog usage - $log.info("saveRiskAssessmentLevelData:", data);
                if (data.message) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    let warningMessage = this.getVariMessage(data.message);
                    warningMessage = warningMessage.replace("%1%", this.vari[0].RISK_ASSESSMENT_LEVEL);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return Promise.reject();
                } else {
                    let updatedRecord = lodash.cloneDeep(data);
                    delete updatedRecord.message;
                    delete updatedRecord.messageType;
                    this.isNew = false;
                    if (idx < 0) {
                        this.domain.originalGridData.push(updatedRecord);
                        this.domain.gridDataResults.push(updatedRecord);
                        this.domain.currentSelectedRecord = updatedRecord;
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        this.domain.currentSelectedRecord = updatedRecord;
                        this.domain.originalGridData.splice(idx, 1, updatedRecord);
                        this.domain.currentRecordIndex = idx;
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = updatedRecord;
                    }
                    this.domain.saveCancel();
                }
            });
    }

    loadData () {
        // TODO: Fix hlog usage - $log.info("loadData");
        if (this.domain.currentSelectedRecord) {
            this.segmentRecord = lodash.cloneDeep(this.domain.currentSelectedRecord);
        } else {
            this.segmentRecord = {};
        }
        this.domain.saveDataDisable = true;
        this.dataChanged = false;
    }

    initNew () {
        // TODO: Fix hlog usage - $log.info("initNew");
        this.segmentRecord = {};
        this.segmentRecord.businessUnit = this.userData.businessUnit;
        this.segmentRecord.RStatus = "A";
        this.segmentRecord.displayOrder = 1;
        this.segmentRecord.revisedBy = this.userData.loginId;
        this.isNew = true;
        this.domain.saveDataDisable = false;
        this.setUserAccess();
    }

    saveFormData() {
        if (this.segmentRecord.riskAssessmentLevel) {
            this.segmentRecord.dateRevised = dateToFrmtDateDetailed(this.segmentRecord.dateRevised);
            this.saveRecord(this.segmentRecord).then(()  => {
                this.loadData();
                this.setUserAccess();
            });
        }
    }

    dataModified() {
        this.dataChanged = true;
        this.domain.saveDataDisable = false;
        this.domain.deleteDisable = true;
        this.domain.createNewDisable = true;
    }

    cancelChanges () {
        if (this.isNew) {
            this.isNew = false;
        }
        this.loadData();
        this.setUserAccess();
        this.dataChanged = false;
        this.domain.saveDataDisable = true;
    }

    isNotAnEmptyRecord(record) {
        return ( !record.riskAssessmentLevel );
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
}// Missing CommonModule export
