import { UIRouter } from '@uirouter/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import { DataSegmentDomain } from './dataSegment.domain';

export class DataSegmentCommonController extends BaseComponentController {
    uiRouter: UIRouter;

    constructor(
        name: string,
        tipSharedService: TipSharedService,
        domain: DataSegmentDomain
    ) {
        super(name, tipSharedService.angularDataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.uiRouter = tipSharedService.uiRouter;
    }

    navToQuery(){
        this.uiRouter.stateService.go("app.datasegment.datasegmentquery");
    }
    navToList(){
        this.uiRouter.stateService.go("app.datasegment.datasegmentlist");
    }
    navToDetail(){
        this.uiRouter.stateService.go("app.datasegment.datasegmentdetail");
    }
}
