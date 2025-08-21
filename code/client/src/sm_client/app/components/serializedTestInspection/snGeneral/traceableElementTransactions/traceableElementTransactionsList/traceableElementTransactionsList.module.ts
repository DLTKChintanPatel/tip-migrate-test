import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TraceableElementTransactionsList } from './traceableElementTransactionsList.component';
import { GenericCodeMaintenanceListModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module';

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        TraceableElementTransactionsList,
    ],
})
class TraceableElementTransactionsListModule { }

export { TraceableElementTransactionsListModule };
