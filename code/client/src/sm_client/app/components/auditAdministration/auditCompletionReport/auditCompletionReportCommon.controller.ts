import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

import { UIRouter } from "@uirouter/core";
import { AuditCompletionReportDomain } from "./auditCompletionReport.domain";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";

export class AuditCompletionReportCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, auditScheduleReportDomain: AuditCompletionReportDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, auditScheduleReportDomain, tipSharedService);
    }
}