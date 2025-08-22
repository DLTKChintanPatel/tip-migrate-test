import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
 import { WorkCenterDomain } from './workCenter.domain';
import BaseComponentController from '../../baseComponent.controller';

export class WorkCenterCommonController extends BaseComponentController {
 
    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, workCenterDomain: WorkCenterDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, workCenterDomain, tipSharedService);
    }

    navToListTab() {
        this.navigationService.goToState('app.codemaintenance.workcenter.workcenterlist');
    }

    navToFormViewTab() {
        this.navigationService.goToState('app.codemaintenance.workcenter.workcenterformview');
    }
}