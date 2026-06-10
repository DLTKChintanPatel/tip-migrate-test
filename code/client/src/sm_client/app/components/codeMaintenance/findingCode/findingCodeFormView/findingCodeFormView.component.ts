'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FindingCodeFormViewService } from './findingCodeFormView.service';
import { FindingCodeDomain } from '../findingCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { FindingCodeCommonController } from '../findingCodeCommon.controller';
import { FindingCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findingCodeUpdateRequestDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'finding-code-form-view',
	templateUrl: './findingCodeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class FindingCodeFormView extends FindingCodeCommonController implements OnInit, OnDestroy {
    findingCodeFormViewService: FindingCodeFormViewService;
    angularDataService: AngularDataService;
    domain: FindingCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any;
    vari: any[];
    readOnly: boolean;
    segmentRecord: any;
    viewOnly: boolean;
    dataChanged: boolean;

    constructor(findingCodeFormViewService: FindingCodeFormViewService, angularDataService: AngularDataService,
        findingCodeDomain: FindingCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("findingCodeFormView",findingCodeFormViewService, angularDataService, messageDialogBoxService, navigationService, findingCodeDomain, tipSharedService, router);

        this.angularDataService = angularDataService;
        this.domain = findingCodeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findingCodeFormViewService = findingCodeFormViewService;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewFindingCodeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "FINDING_CODE_RECORD_CHANGED", () => {
            if (this.domain.newRecord) {
                this.changeRecordTo(this.getNewFindingCodeRecord());
            } else {
                this.changeRecordTo(this.domain.currentSelectedRecord);
            }
        });
        this.subscribeToEventQueueService(this.domain, "SAVE_FINDING_CODE_CHANGES", () => {
            this.saveData();
        });
    }

    getNewFindingCodeRecord() {
        return {
            "businessUnit":                  this.userData.businessUnit,
            "isReplacementFindingValue":     false,
            "isDfltReplacementFindingValue": false,
            "RStatus":                       "A"
        };
    }

    changeRecordTo(record) {
        this.record = lodash.cloneDeep(record);
        if (this.userData.menuAccessMap.MDfrmFinding953 && this.userData.menuAccessMap.MDfrmFinding953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record.RStatus != "I") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.findingCode) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_FINDING_CODE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_FINDING_CODE_BEFORE_CONTINUING : "PLEASE_ENTER_A_FINDING_CODE_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    $("#findingCode").focus();
                }
            });
        } else if (!this.record.findingCodeDesc) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING : "PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    $("#description").focus();
                }
            });
        }

        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }

        this.convertDataForServer(this.record);
        let params: FindingCodeUpdateRequestDTO = {
            "findingCode": {
                ...this.record
            },
            "businessUnit": this.record.businessUnit,
            "isNew":        this.domain.newRecord
        };

        this.findingCodeFormViewService.saveOrUpdateFindingCode(params).subscribe(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].FINDING_CODE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                $("#findingCode").focus();
            } else if (data.findingCode) {
                this.domain.currentSelectedRecord = data.findingCode;
                this.convertDataForUI(this.domain.currentSelectedRecord);
                let findingCode = data.findingCode;
                if (this.domain.newRecord) {
                    this.domain.originalGridData.push(findingCode);
                    this.domain.originalGridDataResults.push(findingCode);
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
                } else {
                    let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
                    if (index != -1) {
                        this.domain.originalGridData.splice(index, 1, findingCode);
                    }
                    this.domain.originalGridDataResults[this.domain.currentRecordIndex] = findingCode;
                }
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
            }
        });
    }

    defaultMandatoryReplacementModified() {
        if (this.record.isDfltReplacementFindingValue) {
            this.record.isReplacementFindingValue = true;
        }

        this.dataModified();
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
