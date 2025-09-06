import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AuditScheduleCalendarReportDomain } from "./auditScheduleCalendarReport.domain";

export class AuditScheduleCalendarReportCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, auditScheduleCalendarReportDomain: AuditScheduleCalendarReportDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, auditScheduleCalendarReportDomain, tipSharedService, router);
    }
}