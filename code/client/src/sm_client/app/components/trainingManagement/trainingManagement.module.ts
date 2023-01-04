
import { NgModule } from "@angular/core";
import { TmJobToSkillModule } from "./tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkill.module";

import { TmReportsModule } from "./tmReports/tmReports.module";


@NgModule({
  imports: [
    TmReportsModule,
    TmJobToSkillModule,
  ]
})
class TrainingManagementModule { }

export { TrainingManagementModule };
