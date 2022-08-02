import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { TmReports }  from './tmReports.component';
import { tmReportsState } from './tmReports.state';
import { TmSkillLevelByPersonnelModule } from "./skillLevelByPersonnel/tmSkillLevelByPersonnel.module";
import { TmSkillsExpirationModule } from "./skillsExpiration/tmSkillsExpiration.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmReportsState
      ]
    }),
    TmSkillLevelByPersonnelModule,
    TmSkillsExpirationModule,
  ],
  declarations: [ TmReports ],
  entryComponents: []
})
class TmReportsModule { }

export { TmReportsModule };
