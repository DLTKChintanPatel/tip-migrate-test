import { Router, RouterModule } from '@angular/router';
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EndUsePartModelService } from './endUsePartModel.service'
import { EndUsePartModelCommonController } from './endUsePartModelCommon.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { EndUsePartModelDomain } from './endUsePartModel.domain';
import * as lodash from 'lodash';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils'
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';

@Component({
	selector: 'end-use-part-model',
    templateUrl: './endUsePartModel.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
export class EndUsePartModel extends EndUsePartModelCommonController implements OnInit, OnDestroy, AfterViewInit {
    endUsePartModelService: EndUsePartModelService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;

    constructor(endUsePartModelService: EndUsePartModelService, angularDataService: AngularDataService, endUsePartModelDomain: EndUsePartModelDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("endUsePartModel", angularDataService, navigationService, endUsePartModelDomain, tipSharedService, messageDialogBoxService, router);
        this.domain = endUsePartModelDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.endUsePartModelService = endUsePartModelService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.returnLanguage();
        
        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.domain.screenReadOnly = true;
        if (this.userData.menuAccessMap["MDfrmGModelNumber953"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 
                && this.domain.currentRecordIndex < this.domain.originalGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('END_USE_PART_MODEL_RECORD_CHANGED');
    }

    canAdd() {
        return !this.domain.screenReadOnly && this.domain.saveDataDisable;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canReactivate() {
        return !this.domain.screenReadOnly && !objectIsEmpty(this.domain.currentSelectedRecord) && this.domain.saveDataDisable && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && !this.domain.saveDataDisable;
    }

    allowNext() {
        return this.domain.saveDataDisable && this.domain.originalGridDataResults.length && this.domain.currentRecordIndex != this.domain.originalGridDataResults.length - 1;
    }

    allowPrev() {
        return this.domain.saveDataDisable && this.domain.originalGridDataResults.length && this.domain.currentRecordIndex;
    }

    openDeleteConfirmModal() {
        this.showWarningMessage("DELETE_RECORD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord(false);
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].END_USE_PARTMODEL);
        this.showWarningMessage(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
        .then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord(true);
            }
        });
    }

    deleteSelectedRecord(reactivate: boolean) {
        let params = {
            "endUsePartModel": {
                ...this.domain.currentSelectedRecord,

                "rstatus": reactivate ? 'A' : 'I',
            },
            "isNew":          false,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": reactivate == true
        };

        this.endUsePartModelService.saveOrUpdateRecord(params).subscribe(data => {
            if (data.message) {
                this.domain.currentSelectedRecord.rstatus = reactivate ? "I" : "A";
                //DUPLICATE_RECORD_IN_OTHER_BU
                let message = data.message;
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].END_USE_PART_MODEL);
                this.showWarningMessage(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
                if (reactivate) {
                    this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.endusepartmodel.endusepartmodellist')]);
                }
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !lodash.isEqual(record, this.domain.currentSelectedRecord));
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.dispatchEvent('DELETE_END_USE_PART_MODEL_RECORD');
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            this.showWarningMessage("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK)
            return true;
        }
        return false;
    }
}
