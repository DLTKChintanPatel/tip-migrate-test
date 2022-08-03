import { NgModule } from "@angular/core";
import { BrowserModule } from '@angular/platform-browser';
import { AmPassFailCodeModule } from "./amPassFailCode/amPassFailCode.module";
import { AuditObjectiveCommentsModule } from "./auditObjectiveComments/auditObjectiveComments.module";
import { AuditScheduleReportModule } from "./auditScheduleReport/auditScheduleReport.module";
import { AuditCompletionReportModule } from "./auditCompletionReport/auditCompletionReport.module";


@NgModule({
  imports: [
    BrowserModule,
    AmPassFailCodeModule,
    AuditCompletionReportModule,
    AuditObjectiveCommentsModule,
    AuditScheduleReportModule
  ],
  entryComponents: []
})
class AuditAdministrationModule { }

export { AuditAdministrationModule };