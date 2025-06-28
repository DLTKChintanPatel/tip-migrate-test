import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';

import { UIRouter } from '@uirouter/angular';
import { DayOfWeekDomain } from './dayOfWeek.domain';
import BaseComponentController from '../../../../baseComponent.controller';

export class DayOfWeekCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter,
        dayOfWeekDomain: DayOfWeekDomain, tipSharedService: TipSharedService) {
            super(name, angularDataService, uiRouter, dayOfWeekDomain, tipSharedService);
    }
}