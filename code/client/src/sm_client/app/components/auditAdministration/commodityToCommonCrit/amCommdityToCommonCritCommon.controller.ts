import BaseComponentController from '../../baseComponent.controller';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmCommodityToCommonRealtionDomain } from './amCommodityToCommonRelation.domain';
import { UIRouter } from '@uirouter/core';

export class AmCommodityToCommoncritCommonController extends BaseComponentController {
    // domain: AmCommodityToCommonRealtionDomain;
    uiRouter: UIRouter;
    constructor(
        name: string,
        commodityToCommonCritDomain: AmCommodityToCommonRealtionDomain,
        tipSharedService: TipSharedService
    ) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, commodityToCommonCritDomain, tipSharedService);
        // this.domain = commodityToCommonCritDomain;
        this.uiRouter = tipSharedService.uiRouter;
    }

    navToList(){
        this.uiRouter.stateService.go('app.amcommoditytocommonrelation.amcommoditycodelist');
    }
    navToCommonCrit() {
        this.uiRouter.stateService.go('app.amcommoditytocommonrelation.amcommoditytocommoncrit');
    }
}