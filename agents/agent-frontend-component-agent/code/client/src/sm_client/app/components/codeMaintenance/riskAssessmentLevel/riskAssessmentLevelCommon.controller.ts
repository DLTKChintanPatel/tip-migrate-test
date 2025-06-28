import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
 import {UIRouter} from '@uirouter/angular';
import { RiskAssessmentLevelDomain } from './riskAssessmentLevel.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class RiskAssessmentLevelCommonController extends BaseComponentController {
 
    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, riskAssessmentLevelDomain: RiskAssessmentLevelDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, riskAssessmentLevelDomain, tipSharedService);
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.mdriskassessmentlevel.mdriskassessmentlevellist');
    }
}