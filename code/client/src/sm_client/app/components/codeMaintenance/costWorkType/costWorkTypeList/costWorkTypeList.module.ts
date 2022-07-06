import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { costWorkTypeListState } from './costWorkTypeList.state';
import { CostWorkTypeList } from './costWorkTypeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        costWorkTypeListState
      ]
    }),
  ],
  declarations: [CostWorkTypeList]
})
class CostWorkTypeListModule { }

export { CostWorkTypeListModule };
