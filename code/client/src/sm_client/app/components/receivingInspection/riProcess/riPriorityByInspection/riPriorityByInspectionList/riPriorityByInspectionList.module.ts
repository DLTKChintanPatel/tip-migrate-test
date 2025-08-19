import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

// MIGRATION: State files will be converted to Angular Router routes
// import { riPriorityByInspectionListState } from ...;
import { RiPriorityByInspectionList } from './riPriorityByInspectionList.component';
import { GenericCodeMaintenanceListModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [RiPriorityByInspectionList]
})
class RiPriorityByInspectionListModule { }

export { RiPriorityByInspectionListModule };
