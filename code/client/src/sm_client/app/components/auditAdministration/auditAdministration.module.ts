import { NgModule } from "@angular/core";
import { BrowserModule } from '@angular/platform-browser';
import { AmPassFailCodeModule } from "./amPassFailCode/amPassFailCode.module";
import { AuditObjectiveCommentsModule } from "./auditObjectiveComments/auditObjectiveComments.module";


@NgModule({
  imports: [
    BrowserModule,
    AmPassFailCodeModule,
    AuditObjectiveCommentsModule
  ],
  entryComponents: []
})
class AuditAdministrationModule { }

export { AuditAdministrationModule };