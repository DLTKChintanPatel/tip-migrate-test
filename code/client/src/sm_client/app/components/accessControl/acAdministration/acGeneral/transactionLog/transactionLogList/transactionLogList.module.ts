import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { transactionLogListState } from './transactionLogList.state';
import { TransactionLogList } from './transactionLogList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        transactionLogListState
      ]
    }),
  ],
  declarations: [TransactionLogList]
})
class TransactionLogListModule { }

export { TransactionLogListModule };
