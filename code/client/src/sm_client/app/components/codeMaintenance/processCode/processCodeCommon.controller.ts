import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {ProcessCodeDomain} from './processCode.domain';
import BaseComponentController from '../../baseComponent.controller';

export class ProcessCodeCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, processCodeDomain: ProcessCodeDomain, tipSharedService: TipSharedService, router: Router) {
            super(name, angularDataService, navigationService, processCodeDomain, tipSharedService, router);
    }

    navToListTab() {
        this.router.navigate(['/app/codemaintenance/processcode/processcodelist']);
    }

    navToQueryTab() {
        this.router.navigate(['/app/codemaintenance/processcode/processcodequery']);
    }

    navToFormViewTab() {
        this.router.navigate(['/app/codemaintenance/processcode/processcodeformview']);
    }
}