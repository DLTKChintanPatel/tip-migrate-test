import DataService from '../../../common/dataservice/dataService';
 import {UIRouter} from '@uirouter/angular';
import { SubscriptionIdentifierDomain } from './subscriptionIdentifier.domain';
import BaseComponentController from '../../baseComponent.controller';
 
 
export class SubscriptionIdentifierCommonController extends BaseComponentController {
 
    constructor(name: string, dataService: DataService, uiRouter : UIRouter, subscriptionIdentifierDomain: SubscriptionIdentifierDomain, rootScope: any) {
        super(name, dataService, uiRouter, subscriptionIdentifierDomain, rootScope);
    }
}