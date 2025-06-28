import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { sfeTraceableElementTransactionsState } from './sfeTraceableElementTransactions.state';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { SfeTraceableElementTransactionsListModule } from "./sfeTraceableElementTransactionsList/sfeTraceableElementTransactionsList.module";
import { SfeTraceableElementTransactionsFormViewModule } from "./sfeTraceableElementTransactionsFormView/sfeTraceableElementTransactionsFormView.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        sfeTraceableElementTransactionsState
      ]
    }),
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    FormsModule,
    SfeTraceableElementTransactionsListModule,
    SfeTraceableElementTransactionsFormViewModule
  ]
})
class SfeTraceableElementTransactionsModule { }

export { SfeTraceableElementTransactionsModule };
