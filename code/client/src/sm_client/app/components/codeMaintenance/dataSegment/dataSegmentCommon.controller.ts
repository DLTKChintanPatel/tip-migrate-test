import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import BaseComponentController from '../../baseComponent.controller';
import { DataSegmentDomain } from './dataSegment.domain';

export class DataSegmentCommonController extends BaseComponentController {
    navigationService: NavigationService;

    constructor(name: string, tipSharedService: TipSharedService, domain: DataSegmentDomain, protected router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
    }

    navToQuery(){
        this.navigate(['/app/datasegment/datasegmentquery']);
    }
    navToList(){
        this.navigate(['/app/datasegment/datasegmentlist']);
    }
    navToDetail(){
        this.navigate(['/app/datasegment/datasegmentdetail']);
    }
}
