'use strict';
import {  CriteriaClassificationCommonController } from '../criteriaClassificationCommon.controller';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CriteriaClassificationFormViewService } from './criteriaClassificationFormView.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CriteriaClassificationDomain } from '../criteriaClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {  GClassCode } from 'src/sm_client/app/common/dataservice/domain/gClassCode.model';
import * as lodash from 'lodash'
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'criteria-classification-form-view',
	templateUrl: './criteriaClassificationFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})

export class CriteriaClassificationFormView extends CriteriaClassificationCommonController implements OnInit, OnDestroy {
    
    criteriaClassificationFormViewService: CriteriaClassificationFormViewService;
    domain: CriteriaClassificationDomain;
    record: GClassCode;
    messageDialogBoxService: MessageDialogBoxService;
    
    constructor(criteriaClassificationFormViewService: CriteriaClassificationFormViewService, angularDataService: AngularDataService, criteriaClassificationDomain: CriteriaClassificationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('criteriaClassificationFormView', angularDataService, navigationService, criteriaClassificationDomain, tipSharedService, router);
       
        this.criteriaClassificationFormViewService = criteriaClassificationFormViewService;
        this.domain = criteriaClassificationDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewCriteriaClassificationRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "CRITERIA_CLASSIFICATION_RECORD_CHANGED", () => {
            if (this.domain.newRecord) {
                this.changeRecordTo(this.getNewCriteriaClassificationRecord());
            } else {
                this.changeRecordTo(this.domain.currentSelectedRecord);
            }
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_CRITERIA_CLASSIFICATION_CHANGES", () => {
            this.saveData();
        });

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getNewCriteriaClassificationRecord() {
        return {
            "businessUnit": this.userData.businessUnit
        };
    }

    changeRecordTo(record) {
        this.record = lodash.cloneDeep(record);
        if (this.userData.menuAccessMap.MDfrmCriteriaClassification953 && this.userData.menuAccessMap.MDfrmCriteriaClassification953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record.RStatus != "I") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.classification) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_CRITERIA_CLASSIFICATION_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_CRITERIA_CLASSIFICATION_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }
        return isValid;
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
       return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            "classCode": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.RStatus
            },
            "businessUnit":   this.userData.businessUnit,
            "isNew":          this.domain.newRecord,
            "isReactivating": false
        };

        this.criteriaClassificationFormViewService.updateSaveClassCode(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].CRITERIA_CLASSIFICATION);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.classCode) {
                this.domain.currentSelectedRecord = data.classCode;
                let index = this.domain.originalGridData.findIndex(item => item.classification == this.domain.currentSelectedRecord.classification);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.classification == this.domain.currentSelectedRecord.classification);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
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

