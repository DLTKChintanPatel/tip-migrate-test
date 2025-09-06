import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { RecordLockDomain } from './recordLock.domain';
import BaseComponentController from '../../baseComponent.controller';

export class RecordLockCommonController extends BaseComponentController {
    domain: RecordLockDomain;
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService,
        recordLockDomain: RecordLockDomain, tipSharedService: TipSharedService, router: Router) {
            super(name, angularDataService, navigationService, recordLockDomain, tipSharedService, router);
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