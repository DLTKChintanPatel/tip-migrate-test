import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import { ProductGroupDomain } from './productGroup.domain'

export class ProductGroupCommonController extends BaseComponentController {

    domain: ProductGroupDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, productGroupDomain: ProductGroupDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, productGroupDomain, tipSharedService, router);
        this.domain = productGroupDomain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmProductGroup953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmProductGroup953 && this.userData.menuAccessMap.MDfrmProductGroup953.accessType == 'E' && (!this.domain.currentSelectedRecord || this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit)) {
            this.domain.viewOnly = false;
        } 
         else {
            this.domain.viewOnly = true;
        }
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentGridDataResults.length - 1;
        this.setRecord(this.domain.currentGridDataResults[this.domain.currentRecordIndex]);
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    allowPrev () {
        return this.domain.currentGridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0;
    }

    allowNext () {
        return this.domain.currentGridDataResults && this.domain.saveDataDisable && this.domain.currentRecordIndex < this.domain.currentGridDataResults.length - 1;
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/productgroup/productgrouplist'], { queryParams: {
            "reload": 'app.codemaintenance.productgroup.productgrouplist'
        } });
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/productgroup/productgroupquery'], { queryParams: {
            "reload": 'app.codemaintenance.productgroup.productgroupquery'
        } });
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/productgroup/productgroupformview'], { queryParams: { "reload": 'app.codemaintenance.action.actionformview' } });
    }
}