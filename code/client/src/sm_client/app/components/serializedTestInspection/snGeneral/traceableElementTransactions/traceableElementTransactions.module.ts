import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { TraceableElementTransactionsQueryModule } from './traceableElementTransactionsQuery/traceableElementTransactionsQuery.module';
import { TraceableElementTransactionsListModule } from './traceableElementTransactionsList/traceableElementTransactionsList.module';
import { TraceableElementTransactionsFormViewModule } from './traceableElementTransactionsFormView/traceableElementTransactionsFormView.module';
import { TraceableElementTransactions }  from './traceableElementTransactions.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        TraceableElementTransactionsQueryModule,
        TraceableElementTransactionsListModule,
        TraceableElementTransactionsFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        FormsModule,
        TraceableElementTransactions
    ],
})
class TraceableElementTransactionsModule { }

export { TraceableElementTransactionsModule };
