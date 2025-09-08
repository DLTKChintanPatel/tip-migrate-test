import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import BaseComponentController from '../../baseComponent.controller';
import { DataSegmentDomain } from './dataSegment.domain';

export class DataSegmentCommonController extends BaseComponentController {
    navigationService: NavigationService;

    constructor(name: string, tipSharedService: TipSharedService, domain: DataSegmentDomain, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        // Removed UI-Router reference - replaced with NavigationService
    }

    navToQuery(){
        this.router.navigate(['/app/datasegment/datasegmentquery']);
    }
    navToList(){
        this.router.navigate(['/app/datasegment/datasegmentlist']);
    }
    navToDetail(){
        this.router.navigate(['/app/datasegment/datasegmentdetail']);
    }
}
