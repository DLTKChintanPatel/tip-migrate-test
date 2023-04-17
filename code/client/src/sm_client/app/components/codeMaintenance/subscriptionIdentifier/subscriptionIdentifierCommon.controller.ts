import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
 import {UIRouter} from '@uirouter/angular';
import { SubscriptionIdentifierDomain } from './subscriptionIdentifier.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class SubscriptionIdentifierCommonController extends BaseComponentController {
 
    constructor(name: string, angularDataService: AngularDataService, uiRouter : UIRouter, subscriptionIdentifierDomain: SubscriptionIdentifierDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, subscriptionIdentifierDomain, tipSharedService);
    }
}