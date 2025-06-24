'use strict';
import $log from 'hlog';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import {UIRouter} from '@uirouter/angular';
import BaseComponentController from '../../../baseComponent.controller';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MdManufacturingPlanRoutingDomain } from './mdManufacturingPlanRouting.domain';
import { MdManufacturingPlanDomain } from '../mdManufacturingPlan.domain';
import { map } from 'rxjs/operators';
import lodash from 'lodash';

export class MdManufacturingPlanRoutingCommonController extends  BaseComponentController  {
    domain: MdManufacturingPlanDomain;
    mfgRoutingDomain: MdManufacturingPlanRoutingDomain;
    messageDialogBoxService : MessageDialogBoxService;

    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, mdRoutingDomain: MdManufacturingPlanDomain, tipSharedService: TipSharedService, mfgRoutingDomain: MdManufacturingPlanRoutingDomain) {
        super(name, angularDataService, uiRouter, mdRoutingDomain, tipSharedService);
        this.tipSharedService = tipSharedService;
        this.domain = mdRoutingDomain;
        this.mfgRoutingDomain = mfgRoutingDomain;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;

    }
}