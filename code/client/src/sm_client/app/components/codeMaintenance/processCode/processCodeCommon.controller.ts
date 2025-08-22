import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import {ProcessCodeDomain} from './processCode.domain';
import BaseComponentController from '../../baseComponent.controller';

export class ProcessCodeCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService,
        processCodeDomain: ProcessCodeDomain, tipSharedService: TipSharedService) {
            super(name, angularDataService, navigationService, processCodeDomain, tipSharedService);
    }

    navToListTab() {
        this.navigationService.goToState('app.codemaintenance.processcode.processcodelist');
    }

    navToQueryTab() {
        this.navigationService.goToState('app.codemaintenance.processcode.processcodequery');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.codemaintenance.processcode.processcodeformview');
    }
}