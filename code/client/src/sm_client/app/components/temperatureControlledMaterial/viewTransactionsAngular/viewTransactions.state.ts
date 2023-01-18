import { Ng2StateDeclaration } from "@uirouter/angular";
import { ViewTransactionsComponent } from './viewTransactions.component';

export const viewTransactionsState: Ng2StateDeclaration = {
    name: 'app.viewtransactions',
    url: '/viewtransactions',
    component: ViewTransactionsComponent,
    abstract: true
};