import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TraceableElementTransactionsQueryModule } from './traceableElementTransactionsQuery/traceableElementTransactionsQuery.module';
import { TraceableElementTransactionsListModule } from './traceableElementTransactionsList/traceableElementTransactionsList.module';
import { TraceableElementTransactionsFormViewModule } from './traceableElementTransactionsFormView/traceableElementTransactionsFormView.module';
import { TraceableElementTransactions }  from './traceableElementTransactions.component';
import { traceableElementTransactionsState } from './traceableElementTransactions.state';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        traceableElementTransactionsState
      ]
    }),
    TraceableElementTransactionsQueryModule,
    TraceableElementTransactionsListModule,
    TraceableElementTransactionsFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    FormsModule
  ],
  declarations: [ TraceableElementTransactions ],
  entryComponents: []
})
class TraceableElementTransactionsModule { }

export { TraceableElementTransactionsModule };
