import { NgModule } from "@angular/core";
import { BrowserModule } from '@angular/platform-browser';
import { CmEscalationModule } from "./cmAdministration/cmGeneral/cmEscalation/cmEscalation.module";
import { CmProcessReportTypeModule } from "./cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportType.module";

@NgModule({
  imports: [
    BrowserModule,
    CmEscalationModule,
    CmProcessReportTypeModule,
  ],
  entryComponents: []
})
class ChangeManagementModule { }

export { ChangeManagementModule };
