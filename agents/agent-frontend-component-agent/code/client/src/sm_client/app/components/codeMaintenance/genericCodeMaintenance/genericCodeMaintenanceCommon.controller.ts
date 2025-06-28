import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../baseComponent.controller';
import { TabInfo } from './genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
 
 
export class GenericCodeMaintenanceCommonController extends BaseComponentController {
    domain: CodeMaintenanceDomainInterface<any, any>;
 
    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, null, tipSharedService);
    }

    onInit(domain?: CodeMaintenanceDomainInterface<any, any>) {
        this.domain = domain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            this.domain.setViewOnly(false);
        } else {
            this.domain.setViewOnly(true);
        }
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }

    setRecord(record: any) {
        this.domain.setCurrentSelectedRecord(record);
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    recordIsEdited() {
        this.domain.setRecordEdited(true);
    }
}
