import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
 import { RiskAssessmentLevelDomain } from './riskAssessmentLevel.domain';
import BaseComponentController from '../../baseComponent.controller';

export class RiskAssessmentLevelCommonController extends BaseComponentController {
 
    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, riskAssessmentLevelDomain: RiskAssessmentLevelDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, riskAssessmentLevelDomain, tipSharedService, router);
    }

    navToListTab() {
        this.router.navigate(['/app/mdriskassessmentlevel/mdriskassessmentlevellist']);
    }
}