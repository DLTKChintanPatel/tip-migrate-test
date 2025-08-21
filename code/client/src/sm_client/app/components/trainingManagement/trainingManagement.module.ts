
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { TmJobToSkillModule } from "./tmAdministration/tmGeneral/tmJobToSkill/tmJobToSkill.module";
import { TmPersonnelMasterModule } from "./tmProcess/tmPersonnelMaster/tmPersonnelMaster.module";
import { TmReportsModule } from "./tmReports/tmReports.module";
import { TmCourseTemplateModule } from "./tmCourseTemplate/tmCourseTemplate.module";
import { TmSetupModule } from "./tmAdministration/tmSetup/tmSetup.module";
import { TmClassSchedulingModule } from "./tmProcess/tmClassScheduling/tmClassScheduling.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TrainingManagementComponent } from './trainingManagement.component';

@NgModule({
    imports: [
        TmReportsModule,
        TmJobToSkillModule,
        TmCourseTemplateModule,
        TmPersonnelMasterModule,
        TmSetupModule,
        TmClassSchedulingModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TrainingManagementComponent
    ],
})
class TrainingManagementModule { }

export { TrainingManagementModule };
