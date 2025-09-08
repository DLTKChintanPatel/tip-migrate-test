import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import { ApprRejectDomain } from './apprReject.domain'

export class ApprRejectCommonController extends BaseComponentController {

    domain: ApprRejectDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, apprRejectDomain: ApprRejectDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, angularDataService, navigationService, apprRejectDomain, tipSharedService, router);
        this.domain = apprRejectDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmApprReject953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmApprReject953 && this.userData.menuAccessMap.MDfrmApprReject953.accessType == 'E' && (!this.domain.currentSelectedRecord || this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit)) {
            this.domain.viewOnly = false;
        } 
         else {
            this.domain.viewOnly = true;
        }
    }

    prevRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridDataResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridDataResults && this.domain.currentGridDataResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridDataResults.length - 1;
            this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridDataResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/apprreject/apprrejectlist']);
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/apprreject/apprrejectquery']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/apprreject/apprrejectformview']);
    }

}