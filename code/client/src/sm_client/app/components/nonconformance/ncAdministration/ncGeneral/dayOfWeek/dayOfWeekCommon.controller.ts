import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { NavigationService } from '../../../../../services/navigation.service';
import { DayOfWeekDomain } from './dayOfWeek.domain';
import BaseComponentController from '../../../../baseComponent.controller';

export class DayOfWeekCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService,
        dayOfWeekDomain: DayOfWeekDomain, tipSharedService: TipSharedService) {
            super(name, angularDataService, navigationService, dayOfWeekDomain, tipSharedService);
    }
}