import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
 import { SubscriptionIdentifierDomain } from './subscriptionIdentifier.domain';
import BaseComponentController from '../../baseComponent.controller';

export class SubscriptionIdentifierCommonController extends BaseComponentController {
 
    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, subscriptionIdentifierDomain: SubscriptionIdentifierDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, subscriptionIdentifierDomain, tipSharedService, router);
    }
}