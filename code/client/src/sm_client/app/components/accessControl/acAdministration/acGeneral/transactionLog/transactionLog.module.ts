import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TransactionLogQueryModule } from './transactionLogQuery/transactionLogQuery.module';
import { TransactionLogListModule } from './transactionLogList/transactionLogList.module';
import { TransactionLog }  from './transactionLog.component';
import { transactionLogState } from './transactionLog.state';
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        transactionLogState
      ]
    }),
    TransactionLogQueryModule,
    TransactionLogListModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TransactionLog ],
  entryComponents: []
})
class TransactionLogModule { }

export { TransactionLogModule };
