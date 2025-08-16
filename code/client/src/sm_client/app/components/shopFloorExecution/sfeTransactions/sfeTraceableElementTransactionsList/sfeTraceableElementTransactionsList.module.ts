import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { sfeTraceableElementTransactionsListState } from "./sfeTraceableElementTransactionsList.state";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        sfeTraceableElementTransactionsListState
      ]
    }),
  ]
})
class SfeTraceableElementTransactionsListModule { }

export { SfeTraceableElementTransactionsListModule };
