import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import { TaskCodeDomain } from './taskCode.domain'

export class TaskCodeCommonController extends BaseComponentController {

    domain: TaskCodeDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, taskCodeDomain: TaskCodeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, taskCodeDomain, tipSharedService, router);
        this.domain = taskCodeDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("NCfrmNcTaskCode188", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.NCfrmNcTaskCode188 && this.userData.menuAccessMap.NCfrmNcTaskCode188.accessType == 'E' && (!this.domain.currentSelectedRecord || this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit)) {
            this.domain.viewOnly = false;
        } 
         else {
            this.domain.viewOnly = true;
        }
    }

    prevRecord() {
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTaskCodeGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentTaskCodeGridResults && this.domain.currentTaskCodeGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTaskCodeGridResults.length - 1;
            this.setRecord(this.domain.currentTaskCodeGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentTaskCodeGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentTaskCodeGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentTaskCodeGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/taskcode/taskcodelist']);
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/taskcode/taskcodequery']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/taskcode/taskcodeformview']);
    }

}