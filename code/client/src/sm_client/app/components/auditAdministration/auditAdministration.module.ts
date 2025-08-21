import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { BrowserModule } from '@angular/platform-browser';
import { AmPassFailCodeModule } from "./amPassFailCode/amPassFailCode.module";
import { AuditObjectiveCommentsModule } from "./auditObjectiveComments/auditObjectiveComments.module";
import { AuditScheduleReportModule } from "./auditScheduleReport/auditScheduleReport.module";
import { AuditCompletionReportModule } from "./auditCompletionReport/auditCompletionReport.module";
import { AuditScheduleCalendarReportModule } from "./auditScheduleCalendarReport/auditScheduleCalendarReport.module";
import { AmToCaRelationReportModule } from "./amToCaRelationReport/amToCaRelationReport.module";
import { AmTypeModule } from "./amType/amType.module";
import { AmCommodityToCommonRealtionModule } from "./commodityToCommonCrit/amCommodityToCommonRelation.module";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { AuditAdministrationComponent  } from './auditAdministration.component';

@NgModule({
  imports: [
    BrowserModule,
    AmPassFailCodeModule,
    AuditCompletionReportModule,
    AuditObjectiveCommentsModule,
    AuditScheduleReportModule,
    AuditScheduleCalendarReportModule,
    AmToCaRelationReportModule,
    AmTypeModule,
    AmCommodityToCommonRealtionModule,
        // MIGRATION: Angular Router will be configured separately
  ],
  
  declarations: [AuditAdministrationComponent],
})
class AuditAdministrationModule { }

export { AuditAdministrationModule };