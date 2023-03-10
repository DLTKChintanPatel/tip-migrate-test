
import { NgModule } from "@angular/core";
import { TmJobToSkillModule } from "./tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkill.module";
import { TmPersonnelMasterModule } from "./tmProcess/tmPersonnelMaster/tmPersonnelMaster.module";
import { TmReportsModule } from "./tmReports/tmReports.module";
import { TmCourseTemplateModule } from "./tmCourseTemplate/tmCourseTemplate.module";
import { TmSetupComponentpModule } from "./tmAdministration/tmSetup/tmSetup.module";
import { TmClassSchedulingModule } from "./tmProcess/tmClassScheduling/tmClassScheduling.module";

@NgModule({
  imports: [
    TmReportsModule,
    TmJobToSkillModule,
    TmCourseTemplateModule,
    TmPersonnelMasterModule,
    TmSetupComponentpModule,
    TmClassSchedulingModule,
  ]
})
class TrainingManagementModule { }

export { TrainingManagementModule };
