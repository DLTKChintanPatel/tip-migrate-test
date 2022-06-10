import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import BaseComponentController from "../../../baseComponent.controller";
import { PlanningApprovalTypeDomain } from "./planningApprovalType.domain";

export class PlanningApprovalTypeCommonController extends BaseComponentController {
    domain: PlanningApprovalTypeDomain;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, planningApprovalTypeDomain: PlanningApprovalTypeDomain, rootScope: any) {
        super(name, dataService, uiRouter, planningApprovalTypeDomain, rootScope)
        this.domain = planningApprovalTypeDomain;
        this.validateUnAuthorizedAccess("MDfrmPlanningApprovalType953", "NOT_AUTHORIZED");
        if ( this.userData.menuAccessMap.MDfrmPlanningApprovalType953.accessType == "V" ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }
}