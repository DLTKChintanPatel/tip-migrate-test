
import { NgModule } from "@angular/core";
import { TmJobToSkillModule } from "./tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkill.module";
import { TmPersonnelMasterModule } from "./tmProcess/tmPersonnelMaster/tmPersonnelMaster.module";
import { TmReportsModule } from "./tmReports/tmReports.module";
import { TmCourseTemplateModule } from "./tmCourseTemplate/tmCourseTemplate.module";

@NgModule({
  imports: [
    TmReportsModule,
    TmJobToSkillModule,
    TmCourseTemplateModule,
    TmPersonnelMasterModule
  ]
})
class TrainingManagementModule { }

export { TrainingManagementModule };
