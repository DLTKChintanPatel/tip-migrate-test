import { NgModule } from "@angular/core";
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
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { AuditAdministrationState } from ...;
import { AuditAdministrationComponent } from "./auditAdministration.component";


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
        RouterModule
  ],
  
  declarations: [AuditAdministrationComponent],
})
class AuditAdministrationModule { }

