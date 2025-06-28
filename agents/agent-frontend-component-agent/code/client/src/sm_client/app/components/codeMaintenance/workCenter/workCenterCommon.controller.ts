import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
 import {UIRouter} from '@uirouter/angular';
import { WorkCenterDomain } from './workCenter.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class WorkCenterCommonController extends BaseComponentController {
 
    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, workCenterDomain: WorkCenterDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, workCenterDomain, tipSharedService);
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.workcenter.workcenterlist');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.workcenter.workcenterformview');
    }
}