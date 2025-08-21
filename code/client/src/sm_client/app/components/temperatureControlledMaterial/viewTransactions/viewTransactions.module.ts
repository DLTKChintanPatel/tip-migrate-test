import { ViewTransactionsComponent } from './viewTransactions.component'
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ViewTransactionsListModule } from './viewTransactionsList/viewTransactionsList.module';

@NgModule({
    imports: [ 
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ViewTransactionsListModule
    ],
    declarations: [ViewTransactionsComponent],
    
})
class ViewTransactionsModule { }
export { ViewTransactionsModule };