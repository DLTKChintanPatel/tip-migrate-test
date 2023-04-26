import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

import { UIRouter } from '@uirouter/angular';
import { CustomerTypeDomain } from './customerType.domain';
import BaseComponentController from '../../baseComponent.controller';

export class CustomerTypeCommonController extends BaseComponentController {
    domain: CustomerTypeDomain;
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter,
        customerTypeDomain: CustomerTypeDomain, tipSharedService: TipSharedService) {
            super(name, angularDataService, uiRouter, customerTypeDomain, tipSharedService);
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