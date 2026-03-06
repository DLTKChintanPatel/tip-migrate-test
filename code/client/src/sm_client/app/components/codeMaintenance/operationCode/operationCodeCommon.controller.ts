// LINT_TAG DABD5A7B2EF3AE95814E48277B7D4A9D793D269FC3B0BABC1EFB14F789E7D49A
'use strict';
import $log from 'hlog';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import lodash from 'lodash';
import BaseComponentController from '../../baseComponent.controller';
import { OperationCodeService } from './operationCode.service';
import { OperationCodeDomain } from './operationCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanDomain } from '../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { map } from 'rxjs/operators';
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';
import { isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';

export class OperationCodeCommonController extends  BaseComponentController  {
    isFromMfgPlan: boolean;
    mdManufacturingPlanDomain : MdManufacturingPlanDomain;
    domain: OperationCodeDomain;
    messageDialogBoxService : MessageDialogBoxService;

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, operationcodedomain: OperationCodeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, operationcodedomain, tipSharedService, router);
        this.tipSharedService = tipSharedService;
        this.domain = operationcodedomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.isFromMfgPlan = this.tipSharedService.stateInfoService.stateInfo.currentState.includes('/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions');

        this.subscribeToEventQueueService(this.domain, "REFRESH_RECORD", () => {
            console.log('Record Refreshed');
            this.refreshOperationCodeRecord();
        });
    }


    viewOnlyCheckForMfgPlan(): boolean {
        return (this.isFromMfgPlan
        && !objectIsEmpty(this.mdManufacturingPlanDomain)
        && !objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && (this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW"
        || this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus == 'I'))
        || (!objectIsEmpty(this.mdManufacturingPlanDomain) && this.mdManufacturingPlanDomain.getDisableUpdatedPlanStatus());
    }

    refreshOperationCodeRecord(isOperationChanged: boolean = false) {
        // ✅ Add defensive null check to prevent undefined access
        if (!this.domain.currentSelectedOperationRecord || !this.domain.currentSelectedOperationRecord.operationCode) {
            console.warn('Cannot refresh - no valid operation record selected');
            return;
        }

        let params = {
            "operationCode":             this.domain.currentSelectedOperationRecord.operationCode,
            "rStatus":                   this.domain.currentSelectedOperationRecord.rstatus,
            "businessUnit":              this.userData.businessUnit,
            "planNumber":                this.domain.currentSelectedOperationRecord.planNumber,
            "gOperationPk":              this.domain.currentSelectedOperationRecord.goperationPk,
            "queryLbu":                  this.domain.usingChildren
        };
        this.angularDataService.getOperationCodeQueryResult(params).pipe(map(response => response.body )).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.operationCodeList && data.operationCodeList.length > 0) {
                    this.domain.currentSelectedOperationRecord = data.operationCodeList[0];
                    this.updateOperationGridLists(this.domain.currentSelectedOperationRecord);
                    if (!isOperationChanged) {
                        this.domain.dispatchEvent('RECORD_REFRESHED');
                    }
                }
                if (isOperationChanged) {
                    this.domain.commonOperationCheckbox = this.domain.currentSelectedOperationRecord.commonOperation == 'T';
                    this.domain.dispatchEvent('OPERATION_RECORD_CHANGED');
                }
            }
        });
    }

    updateOperationGridLists (operationRecord: GOperation): void {
        if ( this.domain.operationCodeGridData && this.domain.operationCodeGridData.length > 0 ) {
            let rowIndex = this.domain.operationCodeGridData.findIndex(
                (item) => item.goperationPk == this.domain.currentSelectedOperationRecord.goperationPk
            );
            if ( rowIndex > -1 ) {
                this.domain.operationCodeGridData[rowIndex] = operationRecord;
            }
        }
        if ( this.domain.currentOperationCodeGridResults && this.domain.currentOperationCodeGridResults.length > 0 ) {
            let rowIndex = this.domain.currentOperationCodeGridResults.findIndex(
                (item) => item.goperationPk === this.domain.currentSelectedOperationRecord.goperationPk
            );

            if ( rowIndex > -1 ) {
                this.domain.currentOperationCodeGridResults[rowIndex] = operationRecord;
            }
        }
    }

    hasPlanRevisionOrApprovalStatusChanged(): boolean {
        if (!this.isFromMfgPlan || !this.mdManufacturingPlanDomain.isMfgPlanUpdated()) {
            return false;
        }
        const latestPlan = this.mdManufacturingPlanDomain.latestManufacturingPlan;
        const currentRecord = this.mdManufacturingPlanDomain.currentSelectedRecord;

        if (isObjectNullOrEmpty(latestPlan)) {
            return false;
        }
        let higherOreLower = 'higher';
        if (latestPlan.planRevision !== currentRecord.planRevision) {
            higherOreLower = latestPlan.planRevision > currentRecord.planRevision? 'higher': 'lower';
            this.showMismatchWarning(
                "MFG_PLAN_SAVED_PLAN_REVISION_MISMATCH_MESSAGE",
                latestPlan.planRevision.toString(),
                higherOreLower
            );
            this.mdManufacturingPlanDomain.setDisableUpdatedPlanStatus(true);
            return true;
        }

        if (latestPlan.planApprovalStatus !== currentRecord.planApprovalStatus) {
            this.showMismatchWarning(
                "MFG_PLAN_SAVED_PLAN_APPROVAL_STATUS_MISMATCH_MESSAGE",
                latestPlan.planApprovalStatus
            );
            this.mdManufacturingPlanDomain.setDisableUpdatedPlanStatus(true);
            return true;
        }

        return false;
    }



    private showMismatchWarning(messageKey: string, planRevisionOrStatus: string, higherOreLower: string = 'higher'): void {
        const rawMessage = this.getVariMessage(messageKey);
        this.warningMessage = rawMessage.replace("%1%", planRevisionOrStatus);
        this.warningMessage = this.warningMessage.replace("%2%", higherOreLower);
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }
}




