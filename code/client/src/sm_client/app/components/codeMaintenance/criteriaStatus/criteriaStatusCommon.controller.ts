import { Router } from '@angular/router';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {CriteriaStatusDomain} from './criteriaStatus.domain';
import BaseComponentController from '../../baseComponent.controller';

export class CriteriaStatusCommonController extends BaseComponentController {
    domain: CriteriaStatusDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, criteriaStatusDomain: CriteriaStatusDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, criteriaStatusDomain, tipSharedService, router);

        this.domain = criteriaStatusDomain;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent("CRITERIA_STATUS_RECORD_CHANGED");
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/criteriastatus/criteriastatuslist']);
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/criteriastatus/criteriastatusquery']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/criteriastatus/criteriastatusformview']);
    }
    
}
