// LINT_TAG F52FF1D5F3464B0B8FC3E8BDADCB378F46706014061D81863ADA1706943D0FFD
'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import { CriteriaClassificationDomain } from './criteriaClassification.domain'
import { isNull } from 'lodash';

export class CriteriaClassificationCommonController extends BaseComponentController {
   
    domain: CriteriaClassificationDomain;
    criticalityCodeList: string[];

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, criteriaClassificationDomain: CriteriaClassificationDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, criteriaClassificationDomain, tipSharedService);
       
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

}

