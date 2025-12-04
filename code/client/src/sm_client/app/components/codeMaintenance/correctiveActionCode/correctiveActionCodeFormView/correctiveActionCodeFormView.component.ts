'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GCaCode } from 'src/sm_client/app/common/dataservice/domain/gCaCode.model';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { CorrectiveActionCodeDomain } from '../correctiveActionCode.domain';
import { CorrectiveActionCodeCommonController } from '../correctiveActionCodeCommon.controller';
import { CorrectiveActionCodeFormViewService } from './correctiveActionCodeFormView.service';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'corrective-action-code-form-view',
    templateUrl: './correctiveActionCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class CorrectiveActionCodeFormView extends CorrectiveActionCodeCommonController implements OnInit, OnDestroy {
    correctiveActionCodeFormViewService: CorrectiveActionCodeFormViewService;
    dataSerice: AngularDataService;
    domain: CorrectiveActionCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    correctiveActionCodeMRUValues: any;
    record: GCaCode;
    newRecord: GCaCode;
    readOnly: boolean;

    constructor(correctiveActionCodeFormViewService: CorrectiveActionCodeFormViewService, angularDataService: AngularDataService, correctiveActionCodeDomain: CorrectiveActionCodeDomain,
        messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super('correctiveActionCodeFormView', angularDataService, navigationService, correctiveActionCodeDomain, tipSharedService, router);
        this.correctiveActionCodeFormViewService = correctiveActionCodeFormViewService;
        this.angularDataService = angularDataService;
        this.domain = correctiveActionCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.setRecord(this.domain.currentSelectedRecord);
        } else {
            this.createNewRecord();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", (event) => {
            this.setRecord(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", (event) => {
            if (this.record.correctCode && this.record.correctCode != "") {
                this.saveData(this.record);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage(this.vari[0].ENTER_CORRECTIVE_CATION_CODE), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", (event) => {
            this.setRecord(this.domain.currentSelectedRecord);
        });
        
        this.subscribeToEventQueueService(this.domain, "CREATE_DATA", (event) => {
            this.createNewRecord();
        });

        this.subscribeToEventQueueService(this.domain, "DELETE_DATA", (event) => {
            this.setRecord(this.domain.currentSelectedRecord);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    createNewRecord() {
        this.record = {
            businessUnit:    this.domain.newRecord ? this.userData.businessUnit : null,
            ncTrace:         "F",
            caTrace:         "F",
            chTrace:         "F",
            appliesToFracas: "F",
            appliesToSpr:    "F",
            correctCode:     null,
            correctLongDesc: null,
            RStatus:         null,
            revisedBy:       null,
            dateRevised:     null,
        };
    }

    setRecord(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
        this.readOnly = objectIsEmpty(record) && !this.domain.newRecord
    }

    saveData(record) {
        let params = {
            "isNew":            this.domain.newRecord,
            "correctiveRecord": record,
            "businessUnit":     this.userData.businessUnit,
            "isReactivating":   false
        };

        this.correctiveActionCodeFormViewService.saveUpdateCorrectiveActionCode( params ).toPromise()
            .then( data => {
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message];
                    warningMessage = warningMessage.replace("%1%", this.vari[0].CORRECTIVE_ACTION_CODE);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let correctiveRecord = data.correctiveRecord;
                    if (this.domain.newRecord) {
                        this.domain.originalGridData.push(correctiveRecord);
                        this.domain.gridDataResults.push(correctiveRecord);
                        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                        if (index != -1) {
                            this.domain.originalGridData.splice(index, 1, correctiveRecord);
                        }
                        this.domain.gridDataResults[this.domain.currentRecordIndex] = correctiveRecord;
                    }
                    this.domain.currentSelectedRecord = correctiveRecord;
                    this.domain.saveCancel();
                    this.domain.dispatchEvent('RECORD_CHANGED');
                }
            } );
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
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