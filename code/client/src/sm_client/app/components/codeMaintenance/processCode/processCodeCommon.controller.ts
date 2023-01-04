import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import { UIRouter } from '@uirouter/angular';
import {ProcessCodeDomain} from './processCode.domain';
import BaseComponentController from '../../baseComponent.controller';

export class ProcessCodeCommonController extends BaseComponentController {
    constructor(name: string, dataService: DataService, uiRouter: UIRouter,
        processCodeDomain: ProcessCodeDomain, tipSharedService: TipSharedService) {
            super(name, dataService, uiRouter, processCodeDomain, tipSharedService);
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.processcode.processcodelist');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.codemaintenance.processcode.processcodequery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.processcode.processcodeformview');
    }
}