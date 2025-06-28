import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AuditScheduleCalendarReportDomain } from "./auditScheduleCalendarReport.domain";

export class AuditScheduleCalendarReportCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, auditScheduleCalendarReportDomain: AuditScheduleCalendarReportDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, auditScheduleCalendarReportDomain, tipSharedService);
    }
}