import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { UIRouterModule } from "@uirouter/angular";
import { DmDocumentFindFormModule } from "../common/findFormAngular/dmDocumentFindForm/dmDocumentFindForm.module";
import { MfgPlanFindFormModule } from "../common/findFormAngular/mfgPlanFindForm/mfgPlanFindForm.module";
import { GridModule } from "../tipBasicComponents/grid/grid.module";
import { ChangeManagementComponent } from "./changeManagement.component";
import { changeManagementState } from "./changeManagement.state";
import { CmIdentificationModule } from "./cmIdentification/cmIdentification.module";
import { CmListModule } from "./cmList/cmList.module";
// import { CmEscalationModule } from "./cmAdministration/cmGeneral/cmEscalation/cmEscalation.module";
// import { CmNotificationTemplateModule } from "./cmAdministration/cmModuleSetup/cmNotificationTemplate/cmNotificationTemplate.module";
// import { CmProcessReportTypeModule } from "./cmAdministration/cmModuleSetup/cmProcessReportType/cmProcessReportType.module";
import {CmReportsModule} from "./cmReports/cmReports.module";

@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    GridModule,
    DmDocumentFindFormModule,
    MfgPlanFindFormModule,
    CmListModule,
    CmIdentificationModule,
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
  declarations: [ ChangeManagementComponent ],
  entryComponents: []
})
export class ChangeManagementModule { }
