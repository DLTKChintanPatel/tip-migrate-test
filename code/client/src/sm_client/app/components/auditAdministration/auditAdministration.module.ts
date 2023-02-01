import { NgModule } from "@angular/core";
import { BrowserModule } from '@angular/platform-browser';
import { AmPassFailCodeModule } from "./amPassFailCode/amPassFailCode.module";
import { AuditObjectiveCommentsModule } from "./auditObjectiveComments/auditObjectiveComments.module";
import { AuditScheduleReportModule } from "./auditScheduleReport/auditScheduleReport.module";
import { AuditCompletionReportModule } from "./auditCompletionReport/auditCompletionReport.module";
import { AuditScheduleCalendarReportModule } from "./auditScheduleCalendarReport/auditScheduleCalendarReport.module";
import { AmToCaRelationReportModule } from "./amToCaRelationReport/amToCaRelationReport.module";
import { AmTypeModule } from "./amTypeAngular/amType.module";


@NgModule({
  imports: [
    BrowserModule,
    AmPassFailCodeModule,
    AuditCompletionReportModule,
    AuditObjectiveCommentsModule,
    AuditScheduleReportModule,
    AuditScheduleCalendarReportModule,
    AmToCaRelationReportModule,
    AmTypeModule
  ],
  entryComponents: []
})
class AuditAdministrationModule { }

export { AuditAdministrationModule };