// LINT_TAG 12425DF078C4D65C94A2BBCCFBD1A4E39BFAF31153FE0C15188048750D478BB3
'use strict';
import { RouterModule } from '@angular/router';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// // TODO: Fix hlog import - import $log from "hlog";
import { CriteriaClassificationCommonController } from './criteriaClassificationCommon.controller'
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import  { CriteriaClassificationService } from './criteriaClassification.service'
import  { CriteriaClassificationDomain } from './criteriaClassification.domain'
import * as lodash from 'lodash'

@Component({
	selector: 'criteria-classification',
    templateUrl: './criteriaClassification.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})

  export class CriteriaClassification extends CriteriaClassificationCommonController implements OnInit, OnDestroy {

    domain: CriteriaClassificationDomain;
    angularDataService: AngularDataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    userData: any;
    criteriaClassificationService: CriteriaClassificationService;

    constructor(criteriaClassificationService: CriteriaClassificationService, angularDataService: AngularDataService, criteriaClassificationDomain: CriteriaClassificationDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('criteriaClassification', angularDataService, navigationService, criteriaClassificationDomain, tipSharedService);
        this.domain = criteriaClassificationDomain;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.criteriaClassificationService = criteriaClassificationService;
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        super.activate();
        super.setAccess();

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

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('I');
                }
            });
    }

    openReactiveConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].CRITERIA_CLASSIFICATION);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteOrReactivateSelectedRecord('A');
                }
            });
    }

    deleteOrReactivateSelectedRecord(rStatus) {
        let params = {
            "classCode":      this.domain.currentSelectedRecord,
            "businessUnit":   this.userData.businessUnit,
            "isNew":          false,
            "isReactivating": rStatus == "A" ? true : false
        };

        params.classCode.RStatus = rStatus;

        this.criteriaClassificationService.deleteOrReactivateCriteriaClassification(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message];
                warningMessage = warningMessage.replace("%1%", this.vari[0].CRITERIA_CLASSIFICATION);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.originalGridDataResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(item => !lodash.isEqual(item, this.domain.currentSelectedRecord));
        if (this.domain.originalGridDataResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = {};
        } else if (this.domain.currentRecordIndex == this.domain.originalGridDataResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
        this.domain.createMapSource();
        this.domain.dispatchEvent('CRITERIA_CLASSIFICATION_RECORD_CHANGED');
    }

    createNewCriteriaClassification() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.dispatchEvent('CRITERIA_CLASSIFICATION_RECORD_CHANGED');
        this.router.navigate([this.navigationService.getRouteForState('app.codemaintenance.criteriaclassification.criteriaclassificationformview')]));
    }

    cancelChanges() {
        this.clearFlags();
        this.domain.dispatchEvent('CRITERIA_CLASSIFICATION_RECORD_CHANGED');
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_CRITERIA_CLASSIFICATION_CHANGES');
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    disableReactivation() {
        return !(this.domain && this.domain.currentSelectedRecord && this.userData.menuAccessMap.MDfrmCriteriaClassification953 && this.userData.menuAccessMap.MDfrmCriteriaClassification953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit);
    }

    isRecordInactive() {
        return (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.RStatus == 'I' );
    }
  }
