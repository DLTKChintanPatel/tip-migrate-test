import { NgModule } from "@angular/core";
import { BrowserModule } from '@angular/platform-browser';
import { CmEscalationModule } from "./cmAdministration/cmGeneral/cmEscalation/cmEscalation.module";
import { CmNotificationTemplateModule } from "./cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate.module";
import { CmProcessReportTypeModule } from "./cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportType.module";
import {CmReportsModule} from "./cmReports/cmReports.module";

@NgModule({
  imports: [
    BrowserModule,
    CmEscalationModule,
    CmProcessReportTypeModule,
    CmNotificationTemplateModule,
    CmReportsModule,
  ],
  entryComponents: []
})
class ChangeManagementModule1 { }

export { ChangeManagementModule1 };
