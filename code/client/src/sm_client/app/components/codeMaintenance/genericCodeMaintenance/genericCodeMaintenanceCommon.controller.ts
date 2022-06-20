import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../baseComponent.controller';
import { TabInfo } from './genericCodeMaintenance.types';
 
 
export class GenericCodeMaintenanceCommonController extends BaseComponentController {
    domain: any = {};
 
    constructor(name: string, dataService: DataService, uiRouter : UIRouter, rootScope: any) {
        super(name, dataService, uiRouter, null, rootScope);
    }

    onInit(domain?: any) {
        this.domain = domain;
    }

    setAccess() {
        this.validateUnAuthorizedAccess(this.domain.getMenuAccessKey(), "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[this.domain.getMenuAccessKey()] && this.userData.menuAccessMap[this.domain.getMenuAccessKey()].accessType == 'E') {
            if (!this.domain.isBuIndependent() && this.domain.currentSelectedRecord && this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit) {
                this.domain.viewOnly = true;
            } else {
                this.domain.viewOnly = false;
            }
        } else {
            this.domain.viewOnly = true;
        }
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }

    setRecord(record: any) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
    }
}
