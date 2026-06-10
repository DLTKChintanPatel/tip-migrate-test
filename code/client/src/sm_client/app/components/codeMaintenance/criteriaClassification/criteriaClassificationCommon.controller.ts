'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import { CriteriaClassificationDomain } from './criteriaClassification.domain'

export class CriteriaClassificationCommonController extends BaseComponentController {
    domain: CriteriaClassificationDomain;
    criticalityCodeList: string[];

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, criteriaClassificationDomain: CriteriaClassificationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, criteriaClassificationDomain, tipSharedService, router);
       
        this.domain = criteriaClassificationDomain;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.criticalityCodeList = ['', 'Major', 'Minor', 'Critical'];

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', ()=> {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.setAccess();
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmCriteriaClassification953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmCriteriaClassification953 && this.userData.menuAccessMap.MDfrmCriteriaClassification953.accessType == 'E' && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit && this.domain.currentSelectedRecord.RStatus != "I") {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.originalGridDataResults.length - 1;
        this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
    }

    allowNext() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex < ( this.domain.originalGridDataResults.length - 1 ) ) ? true : false;
    }

    allowPrev() {
        return ( this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && !this.domain.recordEdited && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('CRITERIA_CLASSIFICATION_RECORD_CHANGED');
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    navToList() {
        this.navigate(["/app/codemaintenance/criteriaclassification/criteriaclassificationlist"]);
    }

    navToFormView() {
        this.navigate(["/app/codemaintenance/criteriaclassification/criteriaclassificationformview"]);
    }
}