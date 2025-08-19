import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

// MIGRATION: State files will be converted to Angular Router routes
// import { traceableElementTransactionsListState } from ...;
import { TraceableElementTransactionsList } from './traceableElementTransactionsList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [TraceableElementTransactionsList]
})
class TraceableElementTransactionsListModule { }

export { TraceableElementTransactionsListModule };
