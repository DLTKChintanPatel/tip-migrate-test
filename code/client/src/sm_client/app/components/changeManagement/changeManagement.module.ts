import { NgModule } from "@angular/core";
import { BrowserModule } from '@angular/platform-browser';
import { CmEscalationModule } from "./cmAdministration/cmGeneral/cmEscalation/cmEscalation.module";
import { CmNotificationTemplateModule } from "./cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate.module";
import { CmProcessReportTypeModule } from "./cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportType.module";

@NgModule({
  imports: [
    BrowserModule,
    CmEscalationModule,
    CmProcessReportTypeModule,
    CmNotificationTemplateModule
  ],
  entryComponents: []
})
class ChangeManagementModule { }

export { ChangeManagementModule };
