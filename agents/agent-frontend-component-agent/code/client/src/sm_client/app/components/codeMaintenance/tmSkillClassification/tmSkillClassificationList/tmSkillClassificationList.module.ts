import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tmSkillClassificationListState } from './tmSkillClassificationList.state';
import { TmSkillClassificationList } from './tmSkillClassificationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        tmSkillClassificationListState
      ]
    }),
  ],
  declarations: [TmSkillClassificationList]
})
class TmSkillClassificationListModule { }

export { TmSkillClassificationListModule };
