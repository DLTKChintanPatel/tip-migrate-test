import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { amCommonCriteriaListState } from './amCommonCriteriaList.state';
import { AmCommonCriteriaList } from './amCommonCriteriaList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        amCommonCriteriaListState
      ]
    }),
  ],
  declarations: [AmCommonCriteriaList]
})
class AmCommonCriteriaListModule { }

export { AmCommonCriteriaListModule };
