import DataService from '../../../common/dataservice/dataService';
 import {UIRouter} from '@uirouter/angular';
import { RiskAssessmentLevelDomain } from './riskAssessmentLevel.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class RiskAssessmentLevelCommonController extends BaseComponentController {
 
    constructor(name: string, dataService: DataService, uiRouter : UIRouter, riskAssessmentLevelDomain: RiskAssessmentLevelDomain, rootScope: any) {
        super(name, dataService, uiRouter, riskAssessmentLevelDomain, rootScope);
    }
}