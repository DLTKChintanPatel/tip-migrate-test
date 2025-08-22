// LINT_TAG DABD5A7B2EF3AE95814E48277B7D4A9D793D269FC3B0BABC1EFB14F789E7D49A
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import * as lodash from 'lodash';
import BaseComponentController from '../../baseComponent.controller';
import { OperationCodeService } from './operationCode.service';
import { OperationCodeDomain } from './operationCode.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanDomain } from '../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { LoadLayoutRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loadLayoutRequestDTO.model';
import { map } from 'rxjs/operators';
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';

export class OperationCodeCommonController extends  BaseComponentController  {
    isFromMfgPlan: boolean;
    mdManufacturingPlanDomain : MdManufacturingPlanDomain;
    domain: OperationCodeDomain;
    messageDialogBoxService : MessageDialogBoxService;
    
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, operationcodedomain: OperationCodeDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, operationcodedomain, tipSharedService);
        this.tipSharedService = tipSharedService;
        this.domain = operationcodedomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.isFromMfgPlan = this.tipSharedService.stateInfoService.stateInfo.currentState.includes('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions');

        this.subscribeToEventQueueService(this.domain, "REFRESH_RECORD", () => {
            console.log('Record Refreshed');
            this.refreshInstructionRecord();
        });
    }

    viewOnlyCheckForMfgPlan() {
        return this.isFromMfgPlan
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain)
        && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)
        && (this.mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus != "NEW"
        || this.mdManufacturingPlanDomain.currentSelectedRecord.rStatus == 'I');
    }
   
    refreshInstructionRecord() {
        let params = {
            "operationCode":             this.domain.currentSelectedOperationRecord.operationCode,
            "rStatus":                   'A',
            "businessUnit":              this.userData.businessUnit,
            "planNumber":                this.domain.currentSelectedOperationRecord.planNumber,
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
                    this.domain.dispatchEvent('RECORD_REFRESHED');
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
}

