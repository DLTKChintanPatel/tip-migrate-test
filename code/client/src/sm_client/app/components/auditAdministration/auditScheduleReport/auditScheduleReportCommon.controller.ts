import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import { AuditScheduleReportDomain } from "./auditScheduleReport.domain";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";

export class AuditScheduleReportCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, auditScheduleReportDomain: AuditScheduleReportDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, auditScheduleReportDomain, tipSharedService);
    }
}