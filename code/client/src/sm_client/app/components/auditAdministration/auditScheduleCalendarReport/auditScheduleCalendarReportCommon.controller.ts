import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AuditScheduleCalendarReportDomain } from "./auditScheduleCalendarReport.domain";

export class AuditScheduleCalendarReportCommonController extends BaseComponentController {
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, auditScheduleCalendarReportDomain: AuditScheduleCalendarReportDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, auditScheduleCalendarReportDomain, tipSharedService);
    }
}