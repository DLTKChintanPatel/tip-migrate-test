import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { PlanningApprovalTypeDomain } from "./planningApprovalType.domain";

export class PlanningApprovalTypeCommonController extends BaseComponentController {
    domain: PlanningApprovalTypeDomain;
    constructor(name: string, navigationService: NavigationService, planningApprovalTypeDomain: PlanningApprovalTypeDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, navigationService, planningApprovalTypeDomain, tipSharedService)
        this.domain = planningApprovalTypeDomain;
        this.validateUnAuthorizedAccess("MDfrmPlanningApprovalType953", "NOT_AUTHORIZED");
        if ( this.userData.menuAccessMap.MDfrmPlanningApprovalType953.accessType == "V" ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }
}