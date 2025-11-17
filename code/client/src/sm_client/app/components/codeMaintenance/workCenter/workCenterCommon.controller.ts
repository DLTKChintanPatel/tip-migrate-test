import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { WorkCenterDomain } from './workCenter.domain';
import BaseComponentController from '../../baseComponent.controller';

export class WorkCenterCommonController extends BaseComponentController {
 
    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, workCenterDomain: WorkCenterDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, workCenterDomain, tipSharedService, router);
    }

    navToListTab() {
        this.navigate(['/app/codemaintenance/workcenter/workcenterlist']);
    }

    navToQueryTab() {
        this.navigate(['/app/codemaintenance/workcenter/workcenterquery']);
    }

    navToFormViewTab() {
        this.navigate(['/app/codemaintenance/workcenter/workcenterformview']);
    }
}