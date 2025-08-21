import BaseComponentController from '../../baseComponent.controller';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmCommodityToCommonRealtionDomain } from './amCommodityToCommonRelation.domain';
export class AmCommodityToCommoncritCommonController extends BaseComponentController {
    // domain: AmCommodityToCommonRealtionDomain;
    navigationService: NavigationService;
    constructor(
        name: string,
        commodityToCommonCritDomain: AmCommodityToCommonRealtionDomain,
        tipSharedService: TipSharedService
    ) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, commodityToCommonCritDomain, tipSharedService);
        // this.domain = commodityToCommonCritDomain;
        // Removed UI-Router reference - replaced with NavigationService
    }

    navToList(){
        this.navigationService.goToState('app.amcommoditytocommonrelation.amcommoditycodelist');
    }
    navToCommonCrit() {
        this.navigationService.goToState('app.amcommoditytocommonrelation.amcommoditytocommoncrit');
    }
}