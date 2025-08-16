import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tmSkillLevelListState } from './tmSkillLevelList.state';
import { TmSkillLevelList } from './tmSkillLevelList.component';
import { GenericCodeMaintenanceListModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        tmSkillLevelListState
      ]
    }),
  ],
  declarations: [TmSkillLevelList]
})
class TmSkillLevelListModule { }

export { TmSkillLevelListModule };
