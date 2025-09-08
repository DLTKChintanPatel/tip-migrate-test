import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import BaseComponentController from '../../baseComponent.controller';
import { BinLocationDomain } from './binLocation.domain'

export class BinLocationCommonController extends BaseComponentController {

    domain: BinLocationDomain

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, binLocationDomain: BinLocationDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, binLocationDomain, tipSharedService, router);
        this.domain = binLocationDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmBinLocation953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmBinLocation953 && this.userData.menuAccessMap.MDfrmBinLocation953.accessType == 'E' && this.domain.currentSelectedRecord && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }
    }

    prevRecord() {
        if (this.domain.originalGridDataResults && this.domain.originalGridDataResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridDataResults[this.domain.currentRecordIndex]);
        }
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

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.setAccess();
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/binlocation/binlocationlist']);
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/binlocation/binlocationquery']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/binlocation/binlocationformview']);
    }

}