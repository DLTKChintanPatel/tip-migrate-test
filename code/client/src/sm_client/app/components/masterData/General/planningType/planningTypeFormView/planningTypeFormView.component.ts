// LINT_TAG 2849FEC531C053138425E8C7081D58CB4CEB189A1EE330BCF3F0AEEF017E1D53
'use strict';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { PlanningTypeFormViewService } from './planningTypeFormView.service';
import { PlanningTypeDomain } from '../planningType.domain';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import * as lodash from 'lodash';
import { PlanningTypeCommonController } from '../planningTypeCommon.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../../utils/dateUtils';
import { triStateCheckBoxToggled } from '../../../../../utils/dxUtils/dxCheckboxUtils'; 
import { GPlanningTypeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gPlanningTypeUpdateRequestDTO.model';

@Component({
	selector: 'planning-type-form-view',
	templateUrl: './planningTypeFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],  })
export class PlanningTypeFormView extends PlanningTypeCommonController implements OnInit, OnDestroy {
    planningTypeFormViewService: PlanningTypeFormViewService;
    domain: PlanningTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    record: any;
    vari: any[];
    readOnly: boolean;
    segmentRecord: any;
    viewOnly: boolean;
    dataChanged: boolean;
    isDefault: boolean;
    constructor(planningTypeFormViewService: PlanningTypeFormViewService,
        planningTypeDomain: PlanningTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("planningTypeFormView",planningTypeFormViewService, messageDialogBoxService,navigationService, planningTypeDomain, tipSharedService);
        this.planningTypeFormViewService = planningTypeFormViewService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = planningTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
        self.isDefault = true;
        this.setAccess();
        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewPlanningTypeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord == null ? {} : this.domain.currentSelectedRecord);
        }
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "PLANNING_TYPE_RECORD_CHANGED", () => {
            if (this.domain.newRecord) {
                this.changeRecordTo(this.getNewPlanningTypeRecord());
            } else {
                this.changeRecordTo(this.domain.currentSelectedRecord);
            }
        });
        this.subscribeToEventQueueService(this.domain, "SAVE_PLANNING_TYPE_CHANGES", () => {
            this.saveData();
        });
    }

    getNewPlanningTypeRecord() {
        return {
            "businessUnit": this.userData.businessUnit
        };
    }

    changeRecordTo(record) {
        this.record = lodash.cloneDeep(record);
        this.isDefault = this.record.isDefault == "T" ? true : false;
        if (this.userData.menuAccessMap.MDfrmPlanningType953 && this.userData.menuAccessMap.MDfrmPlanningType953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record.RStatus != "I") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.planningType) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_PLANNING_TYPE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_PLANNING_TYPE_BEFORE_CONTINUING : "PLEASE_ENTER_A_PLANNING_TYPE_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    $("#planningType").focus();
                }
            });
        } else if (!this.record.planningDesc) {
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
        let params: GPlanningTypeUpdateRequestDTO = {
            "gPlanningType": {
                ...this.record,
                "isDefault": this.isDefault == true ? "T" : "F",
                "RStatus":   'A'
            },
            "businessUnit": this.record.businessUnit,
            "isNew":        this.domain.newRecord,
        };

        this.planningTypeFormViewService.saveOrUpdatePlanningType(params).subscribe(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_TYPE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                $("#planningType").focus();
            } else if (data.gPlanningType) {
                let planningTypeValue = data.gPlanningType;
                planningTypeValue["dateModifiedValue"] = dateToFrmtDateDetailedWithoutAmPm(data.gPlanningType.dateModified);
                this.domain.currentSelectedRecord = planningTypeValue;
                this.updateDefaultPlanningTypeFlag(planningTypeValue);
                let index = this.domain.originalGridData.findIndex(item => item.gPlanningTypePk == this.domain.currentSelectedRecord.gPlanningTypePk);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.gPlanningTypePk == this.domain.currentSelectedRecord.gPlanningTypePk);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                if (this.isDefault == true) {
                    super.populatePlanningTypeList();
                }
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

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }
}
