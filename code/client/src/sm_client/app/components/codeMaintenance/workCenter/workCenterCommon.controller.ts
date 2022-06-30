import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
 import {UIRouter} from '@uirouter/angular';
import { WorkCenterDomain } from './workCenter.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class WorkCenterCommonController extends BaseComponentController {
 
    constructor(name: string, dataService: DataService, uiRouter : UIRouter, workCenterDomain: WorkCenterDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, workCenterDomain, tipSharedService);
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.workcenter.workcenterlist');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.workcenter.workcenterformview');
    }
}