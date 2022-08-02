import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../baseComponent.controller';
import { AmSpecificCriteriaDomain } from './amSpecificCriteria.domain';
 
 
export class AmSpecificCriteriaCommonController extends BaseComponentController {
    domain: AmSpecificCriteriaDomain;

    constructor(name: string, dataService: DataService, uiRouter : UIRouter, amSpecificCriteriaDomain: AmSpecificCriteriaDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, null, tipSharedService);
        this.domain = amSpecificCriteriaDomain;
    }
}
