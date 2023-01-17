import { ViewTransactionsComponent } from './viewTransactions.component'
import { UIRouterModule } from '@uirouter/angular';
import { viewTransactionsState } from './viewTransactions.state';
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ViewTransactionsListModule } from "./viewTransactionsList/viewTransactionsList.module";
@NgModule({
    imports: [ 
        CommonModule,
        UIRouterModule.forChild({
            states: [
                viewTransactionsState
            ]
        }),
        ViewTransactionsListModule
    ],
    declarations: [ViewTransactionsComponent],
    entryComponents: []
})
class ViewTransactionsModule { }
export { ViewTransactionsModule };