import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

// MIGRATION: State files will be converted to Angular Router routes
// import { tempEmptyCodeMaintenanceListState } from ...;
import { TempEmptyCodeMaintenanceList } from './tempEmptyCodeMaintenanceList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
  ],
  declarations: [TempEmptyCodeMaintenanceList]
})
class TempEmptyCodeMaintenanceListModule { }

export { TempEmptyCodeMaintenanceListModule };
