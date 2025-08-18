import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { sfeTraceableElementTransactionsState } from ...;
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { SfeTraceableElementTransactionsListModule } from "./sfeTraceableElementTransactionsList/sfeTraceableElementTransactionsList.module";
import { SfeTraceableElementTransactionsFormViewModule } from "./sfeTraceableElementTransactionsFormView/sfeTraceableElementTransactionsFormView.module";

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    FormsModule,
    SfeTraceableElementTransactionsListModule,
    SfeTraceableElementTransactionsFormViewModule
  ]
})
class SfeTraceableElementTransactionsModule { }

export { SfeTraceableElementTransactionsModule };
