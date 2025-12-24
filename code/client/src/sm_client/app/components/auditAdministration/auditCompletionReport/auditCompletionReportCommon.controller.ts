import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';

import { AuditCompletionReportDomain } from "./auditCompletionReport.domain";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";

export class AuditCompletionReportCommonController extends BaseComponentController {
    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, auditScheduleReportDomain: AuditCompletionReportDomain, tipSharedService: TipSharedService, router: Router) {
        super(name, angularDataService, navigationService, auditScheduleReportDomain, tipSharedService, router);
    }
}