import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { CustomerTypeDomain } from './customerType.domain';
import BaseComponentController from '../../baseComponent.controller';

export class CustomerTypeCommonController extends BaseComponentController {
    domain: CustomerTypeDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, customerTypeDomain: CustomerTypeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, customerTypeDomain, tipSharedService, router);
        this.domain = customerTypeDomain;

        if (this.userData.menuAccessMap.CHfrmChCustomerTypeCode509 && this.userData.menuAccessMap.CHfrmChCustomerTypeCode509.accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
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