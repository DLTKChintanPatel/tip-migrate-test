import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmPersonnelTypeDomain } from './tmPersonnelType.domain'
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';

export class TmPersonnelTypeCommonController extends BaseComponentController {

    domain: TmPersonnelTypeDomain;

    constructor(name: string, navigationService: NavigationService, tmPersonnelTypeDomain: TmPersonnelTypeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, tmPersonnelTypeDomain, tipSharedService, router);
        this.domain = tmPersonnelTypeDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("TMfrmTMPersonnelType575", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.TMfrmTMPersonnelType575 &&  this.userData.menuAccessMap.TMfrmTMPersonnelType575.accessType == 'E' && (!this.domain.currentSelectedRecord || this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit)) {
            this.domain.viewOnly = false;
        } 
         else {
            this.domain.viewOnly = true;
        }
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.currentGridResults.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.router.navigate(['/app/training-management/tmpersonneltype/tmpersonneltypelist']);
    }

    navToQueryTab() {
        this.router.navigate(['/app/training-management/tmpersonneltype/tmpersonneltypequery']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/training-management/tmpersonneltype/tmpersonneltypeformview']);
    }

}