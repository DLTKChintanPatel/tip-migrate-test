import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AuditScheduleReportDomain } from "./auditScheduleReport.domain";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";

export class AuditScheduleReportCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, auditScheduleReportDomain: AuditScheduleReportDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, navigationService, auditScheduleReportDomain, tipSharedService);
    }
}