import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riSpecificCriteriaListState } from './riSpecificCriteriaList.state';
import { RiSpecificCriteriaList } from './riSpecificCriteriaList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        riSpecificCriteriaListState
      ]
    }),
  ],
  declarations: [RiSpecificCriteriaList]
})
class RiSpecificCriteriaListModule { }

export { RiSpecificCriteriaListModule };
