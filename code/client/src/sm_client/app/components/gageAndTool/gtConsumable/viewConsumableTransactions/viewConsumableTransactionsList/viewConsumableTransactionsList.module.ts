import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { viewConsumableTransactionsListState } from './viewConsumableTransactionsList.state';
import { ViewConsumableTransactionsList } from './viewConsumableTransactionsList.component';
import { GenericCodeMaintenanceListModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        viewConsumableTransactionsListState
      ]
    }),
  ],
  declarations: [ViewConsumableTransactionsList]
})
class ViewConsumableTransactionsListModule { }

export { ViewConsumableTransactionsListModule };
