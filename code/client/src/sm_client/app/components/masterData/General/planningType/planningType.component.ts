import { RouterModule } from '@angular/router';// LINT_TAG 84384DB3DED4236D5A99EE70D21B3D727F81AFD12F3D1999739AEB6C7D01AB80
'use strict';

import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed, using NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { PlanningTypeDomain } from './planningType.domain';
import {PlanningTypeService} from './planningType.service';
import { PlanningTypeCommonController } from './planningTypeCommon.controller';
import { GPlanningTypeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gPlanningTypeUpdateRequestDTO.model';

@Component({
	selector: 'planning-type',
    templateUrl: './planningType.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })

export class PlanningType extends PlanningTypeCommonController implements OnInit, OnDestroy {
    planningTypeService: PlanningTypeService;
    vari: any[];
    domain: PlanningTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    readOnly: boolean;
    constructor(planningTypeService: PlanningTypeService, planningTypeDomain: PlanningTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super("planningType", planningTypeService,messageDialogBoxService, navigationService, planningTypeDomain, tipSharedService);
        this.angularDataService = tipSharedService.angularDataService;
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    prevRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    disableNext() {
        return this.domain.recordEdited || !this.domain.originalGridData.length || this.domain.currentRecordIndex == this.domain.originalGridData.length - 1;
    }

    disablePrev() {
        return this.domain.recordEdited || !this.domain.originalGridData.length || !this.domain.currentRecordIndex;
    }

    nextRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_TYPE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivatePlanningType();
                }
            });
    }

    reactivatePlanningType() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_TYPE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivatePlanningType();
                }
            });
    }

    deleteOrReactivatePlanningType() {
        let params: GPlanningTypeUpdateRequestDTO = {
            "gPlanningType": {
                ...this.domain.currentSelectedRecord,
                "RStatus": this.domain.currentSelectedRecord.RStatus == 'A' ? 'I' : 'A',
            },
            "businessUnit":   this.domain.currentSelectedRecord.businessUnit,
            "isReactivating": this.domain.currentSelectedRecord.RStatus == 'I' ? true : false
        };
        console.log('SHOULD BE DELETED');
        this.planningTypeService.deleteOrReactivatePlanningType(params).subscribe(data => {
            console.log('ITEM DELETED');
            if (data.message) {
                this.domain.currentSelectedRecord.RStatus == 'I';
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message];
                warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_TYPE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.findIndex(item => {
            return item.planningType == this.domain.currentSelectedRecord.planningType && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
        });
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        index = this.domain.originalGridDataResults.findIndex(item => {
            return item.planningType == this.domain.currentSelectedRecord.planningType && item.businessUnit == this.domain.currentSelectedRecord.businessUnit;
        });
        if (index != -1) {
            this.domain.originalGridDataResults.splice(index, 1);
        }
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }

        this.domain.dispatchEvent('PLANNING_TYPE_RECORD_CHANGED');
    }

    createNewPlanningType() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.dispatchEvent('PLANNING_TYPE_RECORD_CHANGED');
        this.router.navigate([this.navigationService.getRouteForState('app.masterdata.planningtype.planningtypeformview')]));
    }

    cancelChanges() {
        this.clearFlags();
        this.domain.dispatchEvent('PLANNING_TYPE_RECORD_CHANGED');
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_PLANNING_TYPE_CHANGES');
    }

    isDeleteDisable() {
        return !(this.userData.menuAccessMap && this.userData.menuAccessMap.MDfrmPlanningType953 && this.userData.menuAccessMap.MDfrmPlanningType953.accessType == 'E')
             || (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }
}
