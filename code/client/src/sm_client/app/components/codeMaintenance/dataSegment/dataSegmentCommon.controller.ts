import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import BaseComponentController from '../../baseComponent.controller';
import { DataSegmentDomain } from './dataSegment.domain';

export class DataSegmentCommonController extends BaseComponentController {
    navigationService: NavigationService;

    constructor(
        name: string,
        tipSharedService: TipSharedService,
        domain: DataSegmentDomain
    ) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService);
        // Removed UI-Router reference - replaced with NavigationService
    }

    navToQuery(){
        this.navigationService.goToState("app.datasegment.datasegmentquery");
    }
    navToList(){
        this.navigationService.goToState("app.datasegment.datasegmentlist");
    }
    navToDetail(){
        this.navigationService.goToState("app.datasegment.datasegmentdetail");
    }
}
