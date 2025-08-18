import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeTraceableElementTransactionsListState } from ...;

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ]
})
class SfeTraceableElementTransactionsListModule { }

export { SfeTraceableElementTransactionsListModule };
