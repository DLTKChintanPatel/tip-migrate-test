import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../../common/dataservice/dataService';

import { UIRouter } from '@uirouter/angular';
import { DayOfWeekDomain } from './dayOfWeek.domain';
import BaseComponentController from '../../../../baseComponent.controller';

export class DayOfWeekCommonController extends BaseComponentController {
    constructor(name: string, dataService: DataService, uiRouter: UIRouter,
        dayOfWeekDomain: DayOfWeekDomain, tipSharedService: TipSharedService) {
            super(name, dataService, uiRouter, dayOfWeekDomain, tipSharedService);
    }
}