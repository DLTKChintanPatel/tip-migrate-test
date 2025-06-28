import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
 import {UIRouter} from '@uirouter/angular';
import { CorrectiveActionCodeDomain } from './correctiveActionCode.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class CorrectiveActionCodeCommonController extends BaseComponentController {
 
    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, correctiveActionCodeDomain: CorrectiveActionCodeDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, correctiveActionCodeDomain, tipSharedService);
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.correctiveactioncode.correctiveactioncodelist');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.correctiveactioncode.correctiveactioncodeformview');
    }
}