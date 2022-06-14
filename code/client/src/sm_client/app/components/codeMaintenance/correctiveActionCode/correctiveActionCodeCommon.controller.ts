import DataService from '../../../common/dataservice/dataService';
 import {UIRouter} from '@uirouter/angular';
import { CorrectiveActionCodeDomain } from './correctiveActionCode.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class CorrectiveActionCodeCommonController extends BaseComponentController {
 
    constructor(name: string, dataService: DataService, uiRouter : UIRouter, correctiveActionCodeDomain: CorrectiveActionCodeDomain, rootScope: any) {
        super(name, dataService, uiRouter, correctiveActionCodeDomain, rootScope);
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.codemaintenance.correctiveactioncode.correctiveactioncodelist');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.codemaintenance.correctiveactioncode.correctiveactioncodeformview');
    }
}