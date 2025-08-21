import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TmReports }  from './tmReports.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TmSkillLevelByPersonnelModule } from "./skillLevelByPersonnel/tmSkillLevelByPersonnel.module";
import { TmSkillsExpirationModule } from './skillsExpiration/tmSkillsExpiration.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        TmSkillLevelByPersonnelModule,
        TmSkillsExpirationModule,
        TmReports
    ],
})
class TmReportsModule { }

export { TmReportsModule };
