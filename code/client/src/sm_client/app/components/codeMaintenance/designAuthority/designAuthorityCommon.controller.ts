import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DesignAuthorityDomain } from './designAuthority.domain';
import BaseComponentController from '../../baseComponent.controller';

export class DesignAuthorityCommonController extends BaseComponentController {
    domain: DesignAuthorityDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, designAuthorityDomain: DesignAuthorityDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, designAuthorityDomain, tipSharedService);

        this.domain = designAuthorityDomain;
    }

    navToListTab() {
        this.navigationService.goToState('app.codemaintenance.designauthority.designauthoritylist');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.codemaintenance.designauthority.designauthorityformview');
    }
}
