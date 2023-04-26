// LINT_TAG F2C5CEE489BCF77FA65AEB2484F4860C64EFF99EF9147371CC4033B0C23C48B9
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { FindingCodeFormViewService } from './findingCodeFormView.service';
import { FindingCodeDomain } from '../findingCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import lodash from 'lodash';
import { FindingCodeCommonController } from '../findingCodeCommon.controller';
import $log from 'hlog';
import { FindingCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findingCodeUpdateRequestDTO.model';
@Component({
	selector: 'finding-code-form-view',
	templateUrl: './findingCodeFormView.html'
  })
export class FindingCodeFormView extends FindingCodeCommonController implements OnInit, OnDestroy {
    findingCodeFormViewService: FindingCodeFormViewService;
    angularDataService: AngularDataService;
    domain: FindingCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    record: any;
    vari: any[];
    readOnly: boolean;
    segmentRecord: any;
    viewOnly: boolean;
    dataChanged: boolean;
    constructor(findingCodeFormViewService: FindingCodeFormViewService, angularDataService: AngularDataService,
        findingCodeDomain: FindingCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("findingCodeFormView",findingCodeFormViewService, angularDataService, messageDialogBoxService,uiRouter, findingCodeDomain, tipSharedService);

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
                let index = this.domain.originalGridData.findIndex(item => item.GFindingCodesPk == this.domain.currentSelectedRecord.GFindingCodesPk);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.GFindingCodesPk == this.domain.currentSelectedRecord.GFindingCodesPk);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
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
}
