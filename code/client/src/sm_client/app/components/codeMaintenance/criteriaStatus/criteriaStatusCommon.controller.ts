
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

import {UIRouter} from '@uirouter/angular';
import {CriteriaStatusDomain} from './criteriaStatus.domain';
import BaseComponentController from '../../baseComponent.controller';

export class CriteriaStatusCommonController extends BaseComponentController {
    domain: CriteriaStatusDomain;

    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, criteriaStatusDomain: CriteriaStatusDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, criteriaStatusDomain, tipSharedService);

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
        this.uiRouter.stateService.go('app.codemaintenance.criteriastatus.criteriastatuslist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.criteriastatus.criteriastatusquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.criteriastatus.criteriastatusformview');
    }
    
}
