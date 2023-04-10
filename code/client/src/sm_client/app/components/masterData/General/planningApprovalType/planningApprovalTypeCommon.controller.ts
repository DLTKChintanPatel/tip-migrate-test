import { UIRouter } from "@uirouter/core";
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { PlanningApprovalTypeDomain } from "./planningApprovalType.domain";

export class PlanningApprovalTypeCommonController extends BaseComponentController {
    domain: PlanningApprovalTypeDomain;
    constructor(name: string, uiRouter: UIRouter, planningApprovalTypeDomain: PlanningApprovalTypeDomain, tipSharedService: TipSharedService) {
        super(name, tipSharedService.angularDataService, uiRouter, planningApprovalTypeDomain, tipSharedService)
        this.domain = planningApprovalTypeDomain;
        this.validateUnAuthorizedAccess("MDfrmPlanningApprovalType953", "NOT_AUTHORIZED");
        if ( this.userData.menuAccessMap.MDfrmPlanningApprovalType953.accessType == "V" ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }
}