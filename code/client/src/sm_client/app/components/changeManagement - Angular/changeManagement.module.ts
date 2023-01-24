import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { UIRouterModule } from "@uirouter/angular";
import { changeManagementState } from "./changeManagement.state";
// import { CmEscalationModule } from "./cmAdministration/cmGeneral/cmEscalation/cmEscalation.module";
// import { CmNotificationTemplateModule } from "./cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate.module";
// import { CmProcessReportTypeModule } from "./cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportType.module";
import {CmReportsModule} from "./cmReports/cmReports.module";

@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    // CmEscalationModule,
    // CmProcessReportTypeModule,
    // CmNotificationTemplateModule,
    UIRouterModule.forChild({
      states: [
        changeManagementState
      ]
    }),
    CmReportsModule,
  ],
  entryComponents: []
})
class ChangeManagementModule { }

export { ChangeManagementModule };
