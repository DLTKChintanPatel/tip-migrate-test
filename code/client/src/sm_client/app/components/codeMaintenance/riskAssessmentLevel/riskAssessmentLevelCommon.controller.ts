import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
 import {UIRouter} from '@uirouter/angular';
import { RiskAssessmentLevelDomain } from './riskAssessmentLevel.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class RiskAssessmentLevelCommonController extends BaseComponentController {
 
    constructor(name: string, dataService: DataService, uiRouter : UIRouter, riskAssessmentLevelDomain: RiskAssessmentLevelDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, riskAssessmentLevelDomain, tipSharedService);
    }
}