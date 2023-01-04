import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';
 import {UIRouter} from '@uirouter/angular';
import { SubscriptionIdentifierDomain } from './subscriptionIdentifier.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class SubscriptionIdentifierCommonController extends BaseComponentController {
 
    constructor(name: string, dataService: DataService, uiRouter : UIRouter, subscriptionIdentifierDomain: SubscriptionIdentifierDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, subscriptionIdentifierDomain, tipSharedService);
    }
}