'use strict';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController from '../../../baseComponent.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanRoutingDomain } from './mdManufacturingPlanRouting.domain';
import { MdManufacturingPlanDomain } from '../mdManufacturingPlan.domain';
import { map } from 'rxjs/operators';
import * as lodash from 'lodash';

export class MdManufacturingPlanRoutingCommonController extends  BaseComponentController  {
    domain: MdManufacturingPlanDomain;
    mfgRoutingDomain: MdManufacturingPlanRoutingDomain;
    messageDialogBoxService : MessageDialogBoxService;

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, mdRoutingDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService, mfgRoutingDomain: MdManufacturingPlanRoutingDomain, router: Router) {
        super(name, angularDataService, navigationService, mdRoutingDomain, tipSharedService, router);
        this.tipSharedService = tipSharedService;
        this.domain = mdRoutingDomain;
        this.mfgRoutingDomain = mfgRoutingDomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;

    }
}