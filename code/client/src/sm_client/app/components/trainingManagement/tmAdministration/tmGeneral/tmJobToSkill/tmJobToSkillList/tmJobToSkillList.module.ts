import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tmJobToSkillListState } from './tmJobToSkillList.state';
import { TmJobToSkillList } from './tmJobToSkillList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        tmJobToSkillListState
      ]
    }),
  ],
  declarations: [TmJobToSkillList]
})
class TmJobToSkillListModule { }

export { TmJobToSkillListModule };
