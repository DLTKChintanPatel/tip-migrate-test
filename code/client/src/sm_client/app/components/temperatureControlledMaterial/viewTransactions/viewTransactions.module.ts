import { ViewTransactionsComponent } from './viewTransactions.component'
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from '@uirouter/angular';
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { viewTransactionsState } from ...;
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ViewTransactionsListModule } from "./viewTransactionsList/viewTransactionsList.module";
@NgModule({
    imports: [ 
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ViewTransactionsListModule
    ],
    declarations: [ViewTransactionsComponent],
    
})
class ViewTransactionsModule { }
export { ViewTransactionsModule };