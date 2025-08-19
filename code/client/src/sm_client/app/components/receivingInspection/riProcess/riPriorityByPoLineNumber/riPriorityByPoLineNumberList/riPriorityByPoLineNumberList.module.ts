import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

// MIGRATION: State files will be converted to Angular Router routes
// import { riPriorityByPoLineNumberListState } from ...;
import { RiPriorityByPoLineNumberList } from './riPriorityByPoLineNumberList.component';
import { GenericCodeMaintenanceListModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [RiPriorityByPoLineNumberList]
})
class RiPriorityByPoLineNumberListModule { }

export { RiPriorityByPoLineNumberListModule };
