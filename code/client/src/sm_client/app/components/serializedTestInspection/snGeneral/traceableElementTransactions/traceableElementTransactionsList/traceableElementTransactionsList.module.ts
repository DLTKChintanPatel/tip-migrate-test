import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { traceableElementTransactionsListState } from './traceableElementTransactionsList.state';
import { TraceableElementTransactionsList } from './traceableElementTransactionsList.component';
import { GenericCodeMaintenanceListModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        traceableElementTransactionsListState
      ]
    }),
  ],
  declarations: [TraceableElementTransactionsList]
})
class TraceableElementTransactionsListModule { }

export { TraceableElementTransactionsListModule };
