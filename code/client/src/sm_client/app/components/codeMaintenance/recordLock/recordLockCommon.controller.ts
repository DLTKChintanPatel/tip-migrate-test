import DataService from '../../../common/dataservice/dataService';

import { UIRouter } from '@uirouter/angular';
import { RecordLockDomain } from './recordLock.domain';
import BaseComponentController from '../../baseComponent.controller';

export class RecordLockCommonController extends BaseComponentController {
    domain: RecordLockDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter,
        recordLockDomain: RecordLockDomain, rootScope: any) {
            super(name, dataService, uiRouter, recordLockDomain, rootScope);
            this.domain = recordLockDomain;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
}