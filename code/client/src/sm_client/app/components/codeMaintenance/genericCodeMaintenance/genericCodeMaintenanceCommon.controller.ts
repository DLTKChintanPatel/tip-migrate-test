import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../baseComponent.controller';
import lodash from 'lodash';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import $log from 'hlog';
import { dateToFrmtDateDetailed } from '../../../utils/dateUtils';
import { TabInfo } from './genericCodeMaintenance.types'
 
 
export class GenericCodeMaintenanceCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    domain: any = {};
    tabInfoList: TabInfo[];
 
    constructor(name: string, dataService: DataService, messageDialogBoxService: MessageDialogBoxService, uiRouter : UIRouter, rootScope: any) {
        super(name, dataService, uiRouter, null, rootScope);
        this.messageDialogBoxService = messageDialogBoxService;
    }

    onInit(domain?: any, tabList?: TabInfo[]) {
        this.tabInfoList = tabList;
        this.domain = domain;
        super.onInit(this.domain);
    }

    setAccess(menuAccessKey: string, buIndependent?: boolean) {
        this.validateUnAuthorizedAccess(menuAccessKey, "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap[menuAccessKey] && this.userData.menuAccessMap[menuAccessKey].accessType == 'E') {
            if (!buIndependent && this.domain.currentSelectedRecord && this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit) {
                this.domain.viewOnly = true;
            } else {
                this.domain.viewOnly = false;
            }
        } else {
            this.domain.viewOnly = true;
        }
    }

    navToTab(tabName: string) {
        let tab = this.tabInfoList.find(tab => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }
}
