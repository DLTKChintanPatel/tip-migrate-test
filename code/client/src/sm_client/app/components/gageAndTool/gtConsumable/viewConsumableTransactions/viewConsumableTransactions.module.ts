import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ViewConsumableTransactionsQueryModule } from './viewConsumableTransactionsQuery/viewConsumableTransactionsQuery.module';
import { ViewConsumableTransactionsListModule } from './viewConsumableTransactionsList/viewConsumableTransactionsList.module';
import { ViewConsumableTransactionsFormViewModule } from './viewConsumableTransactionsFormView/viewConsumableTransactionsFormView.module';
import { ViewConsumableTransactions }  from './viewConsumableTransactions.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ViewConsumableTransactionsQueryModule,
        ViewConsumableTransactionsListModule,
        ViewConsumableTransactionsFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ViewConsumableTransactions
    ],
})
class ViewConsumableTransactionsModule { }

export { ViewConsumableTransactionsModule };
