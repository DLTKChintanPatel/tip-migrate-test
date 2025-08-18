
import { NgModule } from "@angular/core";
import { TmJobToSkillModule } from "./tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkill.module";
import { TmPersonnelMasterModule } from "./tmProcess/tmPersonnelMaster/tmPersonnelMaster.module";
import { TmReportsModule } from "./tmReports/tmReports.module";
import { TmCourseTemplateModule } from "./tmCourseTemplate/tmCourseTemplate.module";
import { TmSetupComponentpModule } from "./tmAdministration/tmSetup/tmSetup.module";
import { TmClassSchedulingModule } from "./tmProcess/tmClassScheduling/tmClassScheduling.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { trainingManagementState } from ...;
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TrainingManagementComponent } from "./trainingManagement.component";

@NgModule({
  imports: [
    TmReportsModule,
    TmJobToSkillModule,
    TmCourseTemplateModule,
    TmPersonnelMasterModule,
    TmSetupComponentpModule,
    TmClassSchedulingModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [TrainingManagementComponent]
})
class TrainingManagementModule { }

export { TrainingManagementModule };
