import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ViewConsumableTransactionsQueryModule } from './viewConsumableTransactionsQuery/viewConsumableTransactionsQuery.module';
import { ViewConsumableTransactionsListModule } from './viewConsumableTransactionsList/viewConsumableTransactionsList.module';
import { ViewConsumableTransactionsFormViewModule } from './viewConsumableTransactionsFormView/viewConsumableTransactionsFormView.module';
import { ViewConsumableTransactions }  from './viewConsumableTransactions.component';
import { viewConsumableTransactionsState } from './viewConsumableTransactions.state';
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        viewConsumableTransactionsState
      ]
    }),
    ViewConsumableTransactionsQueryModule,
    ViewConsumableTransactionsListModule,
    ViewConsumableTransactionsFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ViewConsumableTransactions ],
  entryComponents: []
})
class ViewConsumableTransactionsModule { }

export { ViewConsumableTransactionsModule };
