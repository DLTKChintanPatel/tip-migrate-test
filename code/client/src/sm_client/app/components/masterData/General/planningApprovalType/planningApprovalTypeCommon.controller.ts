import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import BaseComponentController from "../../../baseComponent.controller";
import { PlanningApprovalTypeDomain } from "./planningApprovalType.domain";

export class PlanningApprovalTypeCommonController extends BaseComponentController {
    domain: PlanningApprovalTypeDomain;
    constructor(name: string, navigationService: NavigationService, planningApprovalTypeDomain: PlanningApprovalTypeDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, planningApprovalTypeDomain, tipSharedService, router);
        this.domain = planningApprovalTypeDomain;
        this.validateUnAuthorizedAccess("MDfrmPlanningApprovalType953", "NOT_AUTHORIZED");
        if ( this.userData.menuAccessMap.MDfrmPlanningApprovalType953.accessType == "V" ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    navToListTab() {
        this.navigate(['/app/planningapprovaltype/planningapprovaltypelist']);
    }

    navToQueryTab() {
        this.navigate(['/app/planningapprovaltype/planningapprovaltypequery']);
    }

    navToFormViewTab() {
        this.navigate(['/app/planningapprovaltype/planningapprovaltypeformview']);
    }
}