import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CorrectiveActionCodeDomain } from './correctiveActionCode.domain';
import BaseComponentController from '../../baseComponent.controller';

export class CorrectiveActionCodeCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, correctiveActionCodeDomain: CorrectiveActionCodeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, correctiveActionCodeDomain, tipSharedService, router);
    }

    navToQueryTab() {
        this.navigate(['/app/codemaintenance/correctiveactioncode/correctiveactioncodequery']);
    }

    navToListTab() {
        this.navigate(['/app/codemaintenance/correctiveactioncode/correctiveactioncodelist']);
    }

    navToFormViewTab() {
        this.navigate(['/app/codemaintenance/correctiveactioncode/correctiveactioncodeformview']);
    }
}