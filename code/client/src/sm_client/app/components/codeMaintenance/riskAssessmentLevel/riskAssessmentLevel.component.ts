// LINT_TAG BED71ABCC5CF789D5A99688C997395071E9326CA3B4086813A996650149D493C
'use strict';
import { RouterModule } from '@angular/router';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { RiskAssessmentLevelDomain } from './riskAssessmentLevel.domain';
import { RiskAssessmentLevelService } from './riskAssessmentLevel.service';
import { RiskAssessmentLevelCommonController } from './riskAssessmentLevelCommon.controller';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'risk-assessment-level',
    templateUrl: './riskAssessmentLevel.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ]
})
export class RiskAssessmentLevel extends RiskAssessmentLevelCommonController implements OnInit, OnDestroy {
    riskAssessmentLevelService: RiskAssessmentLevelService;
    dataSerice: AngularDataService;
    domain: RiskAssessmentLevelDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    
    constructor(riskAssessmentLevelService: RiskAssessmentLevelService, angularDataService: AngularDataService, riskAssessmentLevelDomain: RiskAssessmentLevelDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router) {
        super('riskAssessmentLevel', angularDataService, navigationService, riskAssessmentLevelDomain, tipSharedService);
        this.riskAssessmentLevelService = riskAssessmentLevelService;
        this.angularDataService = angularDataService;
        this.domain = riskAssessmentLevelDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;

        this.domain.viewOnly = this.userData.menuAccessMap.MDfrmGRiskAssessmentLevel953.accessType == 'E' ? false : true;
        this.domain.businessUnit = this.userData.businessUnit;
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getLoginIdRelationByModule( allRelations, module ) {
        let relationForModule = allRelations.filter( relation => {
            return relation.appliesToModule == module;
        });
        return relationForModule;
    }

    updateRecord(record, newStatus) {
        let idx = this.domain.gridDataResults.findIndex( function(elem) {
            return (elem.riskAssessmentLevel == record.riskAssessmentLevel && elem.businessUnit == record.businessUnit);
        });

        let done = false;
        let params = lodash.cloneDeep(record);
        params.RStatus = newStatus;
        params.reactivating = newStatus == "A" ? true : false;
        this.riskAssessmentLevelService.saveRiskAssessmentLevelData(params)
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info("saveRiskAssessmentLevelData:", data);
                if (data.message) {
                    //DUPLICATE_RECORD_IN_OTHER_BU
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].RISK_ASSESSMENT_LEVEL);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromGrid();
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.originalGridData.indexOf(this.domain.currentSelectedRecord);
        if (index != -1) {
            this.domain.originalGridData.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.currentRecordIndex, 1);
            if (this.domain.currentRecordIndex > 0) {
                this.domain.currentRecordIndex--;
            }
            this.domain.currentSelectedRecord = this.domain.gridDataResults[this.domain.currentRecordIndex];
            this.domain.saveCancel();
            this.domain.dispatchEvent('DELETE_RECORD');
        }
        if (this.domain.originalGridData.length == 0) {
            this.domain.currentSelectedRecord = null;
            this.domain.saveCancel();
            this.navToListTab();
        }
    }

    // save data
    saveData() {
        this.domain.dispatchEvent('SAVE_DATA');
    }

    cancelData() {
        this.domain.saveCancel();
        this.domain.dispatchEvent('CANCEL_DATA');
    }

    createRecord() {
        // TODO: Fix hlog usage - $log.info("createRecord");
        this.domain.createRecord();
        this.router.navigate([this.navigationService.getRouteForState('app.mdriskassessmentlevel.mdriskassessmentlevelformview')]));
        this.domain.dispatchEvent('CREATE_RECORD');
    }

    deleteRecord() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "I");
                }
            });
    }

    reactivate() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].RISK_ASSESSMENT_LEVEL);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.updateRecord(this.domain.currentSelectedRecord, "A");
                    // this.domain.dispatchEvent('REACTIVATE_RECORD');
                }
            });
    }

    prevRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.gridDataResults && this.domain.gridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
            this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.gridDataResults && this.domain.gridDataResults.length && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.gridDataResults && this.domain.gridDataResults.length && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.gridDataResults.length - 1 ) ) ? true : false;
    }
}// Missing CommonModule export
