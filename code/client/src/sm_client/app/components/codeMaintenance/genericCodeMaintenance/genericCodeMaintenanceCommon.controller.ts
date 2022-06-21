import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../baseComponent.controller';
import { TabInfo } from './genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
 
 
export class GenericCodeMaintenanceCommonController extends BaseComponentController {
    domain: CodeMaintenanceDomainInterface<any, any>;
 
    constructor(name: string, dataService: DataService, uiRouter : UIRouter, rootScope: any) {
        super(name, dataService, uiRouter, null, rootScope);
    }

    onInit(domain?: CodeMaintenanceDomainInterface<any, any>) {
        this.domain = domain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            if (!this.domain.isBuIndependent() && this.domain.getCurrentSelectedRecord() && this.userData.businessUnit != this.domain.getCurrentSelectedRecord().businessUnit) {
                this.domain.setViewOnly(true);
            } else {
                this.domain.setViewOnly(false);
            }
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
        this.setAccess();
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    recordIsEdited() {
        this.domain.setRecordEdited(true);
    }
}
