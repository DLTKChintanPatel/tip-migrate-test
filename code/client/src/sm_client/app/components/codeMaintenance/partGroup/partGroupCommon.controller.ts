import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import { UIRouter } from '@uirouter/angular';
import PartGroupDomain from './partGroup.domain';
import BaseComponentController from '../../baseComponent.controller';

export class PartGroupCommonController extends BaseComponentController {
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, partGroupDomain: PartGroupDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, partGroupDomain, tipSharedService);
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.partgroup.partgrouplist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.partgroup.partgroupquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.partgroup.partgroupformview');
    }
}