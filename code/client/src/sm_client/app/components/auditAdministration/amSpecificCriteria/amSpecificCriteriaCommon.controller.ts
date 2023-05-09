import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../baseComponent.controller';
import { AmSpecificCriteriaDomain } from './amSpecificCriteria.domain';
 
 
export class AmSpecificCriteriaCommonController extends BaseComponentController {
    domain: AmSpecificCriteriaDomain;

    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, amSpecificCriteriaDomain: AmSpecificCriteriaDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, null, tipSharedService);
        this.domain = amSpecificCriteriaDomain;
    }
}
