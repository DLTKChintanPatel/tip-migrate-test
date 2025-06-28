import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { specificCriteriaListState } from './specificCriteriaList.state';
import { SpecificCriteriaList } from './specificCriteriaList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        specificCriteriaListState
      ]
    }),
  ],
  declarations: [SpecificCriteriaList]
})
class SpecificCriteriaListModule { }

export { SpecificCriteriaListModule };
