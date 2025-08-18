import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TmReports }  from './tmReports.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { tmReportsState } from ...;
import { TmSkillLevelByPersonnelModule } from "./skillLevelByPersonnel/tmSkillLevelByPersonnel.module";
import { TmSkillsExpirationModule } from "./skillsExpiration/tmSkillsExpiration.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TmSkillLevelByPersonnelModule,
    TmSkillsExpirationModule,
  ],
  declarations: [ TmReports ],
  
})
class TmReportsModule { }

export { TmReportsModule };
