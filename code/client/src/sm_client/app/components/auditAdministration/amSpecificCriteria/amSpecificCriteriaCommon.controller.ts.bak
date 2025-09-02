import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../baseComponent.controller';
import { AmSpecificCriteriaDomain } from './amSpecificCriteria.domain';

export class AmSpecificCriteriaCommonController extends BaseComponentController {
    domain: AmSpecificCriteriaDomain;

    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, amSpecificCriteriaDomain: AmSpecificCriteriaDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, null, tipSharedService);
        this.domain = amSpecificCriteriaDomain;
    }
}
