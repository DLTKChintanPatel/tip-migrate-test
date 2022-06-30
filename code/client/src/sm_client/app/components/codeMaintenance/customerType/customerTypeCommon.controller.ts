import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import { UIRouter } from '@uirouter/angular';
import { CustomerTypeDomain } from './customerType.domain';
import BaseComponentController from '../../baseComponent.controller';

export class CustomerTypeCommonController extends BaseComponentController {
    domain: CustomerTypeDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter,
        customerTypeDomain: CustomerTypeDomain, tipSharedService: TipSharedService) {
            super(name, dataService, uiRouter, customerTypeDomain, tipSharedService);
            this.domain = customerTypeDomain;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.saveDataDisable = true;
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }
}