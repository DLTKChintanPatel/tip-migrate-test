import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
 import { WorkCenterDomain } from './workCenter.domain';
import BaseComponentController from '../../baseComponent.controller';

export class WorkCenterCommonController extends BaseComponentController {
 
    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, workCenterDomain: WorkCenterDomain, tipSharedService: TipSharedService, private router: Router) {
        super(name, angularDataService, navigationService, workCenterDomain, tipSharedService);
    }

    navToListTab() {
        this.router.navigate(['app.codemaintenance.workcenter.workcenterlist']);
    }

    navToFormViewTab() {
        this.router.navigate(['app.codemaintenance.workcenter.workcenterformview']);
    }
}