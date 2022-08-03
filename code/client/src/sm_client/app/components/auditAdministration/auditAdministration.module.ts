import { NgModule } from "@angular/core";
import { BrowserModule } from '@angular/platform-browser';
import { AmPassFailCodeModule } from "./amPassFailCode/amPassFailCode.module";
import { AuditObjectiveCommentsModule } from "./auditObjectiveComments/auditObjectiveComments.module";
import { AuditScheduleReportModule } from "./auditScheduleReport/auditScheduleReport.module";


@NgModule({
  imports: [
    BrowserModule,
    AmPassFailCodeModule,
    AuditObjectiveCommentsModule,
    AuditScheduleReportModule
  ],
  entryComponents: []
})
class AuditAdministrationModule { }

export { AuditAdministrationModule };