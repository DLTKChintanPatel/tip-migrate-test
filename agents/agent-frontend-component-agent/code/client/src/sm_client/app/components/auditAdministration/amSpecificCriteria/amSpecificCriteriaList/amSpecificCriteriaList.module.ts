import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amSpecificCriteriaListState } from './amSpecificCriteriaList.state';
import { AmSpecificCriteriaList } from './amSpecificCriteriaList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        amSpecificCriteriaListState
      ]
    }),
  ],
  declarations: [AmSpecificCriteriaList]
})
class AmSpecificCriteriaListModule { }

export { AmSpecificCriteriaListModule };
