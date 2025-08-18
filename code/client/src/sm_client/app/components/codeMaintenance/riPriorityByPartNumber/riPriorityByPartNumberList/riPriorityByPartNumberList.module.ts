import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { riPriorityByPartNumberListState } from ...;
import { RiPriorityByPartNumberList } from './riPriorityByPartNumberList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [RiPriorityByPartNumberList]
})
class RiPriorityByPartNumberListModule { }

export { RiPriorityByPartNumberListModule };
