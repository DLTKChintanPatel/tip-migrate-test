import DataService from "src/sm_client/app/common/dataservice/dataService";

import { UIRouter } from "@uirouter/core";
import { AuditScheduleReportDomain } from "./auditScheduleReport.domain";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";

export class AuditScheduleReportCommonController extends BaseComponentController {
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, auditScheduleReportDomain: AuditScheduleReportDomain, tipSharedService: TipSharedService) {
        super(name, dataService, uiRouter, auditScheduleReportDomain, tipSharedService);
    }
}