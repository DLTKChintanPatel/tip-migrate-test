import BaseComponentController from '../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmCommodityToCommonRealtionDomain } from './amCommodityToCommonRelation.domain';

export class AmCommodityToCommoncritCommonController extends BaseComponentController {
    domain: AmCommodityToCommonRealtionDomain;
    userData: any;
    constructor(
        name: string,
        commodityToCommonCritDomain: AmCommodityToCommonRealtionDomain,
        tipSharedService: TipSharedService
    ) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, commodityToCommonCritDomain, tipSharedService);
        this.domain = commodityToCommonCritDomain;
        this.userData = tipSharedService.angularDataService.getUser().getUserData();
    }
}