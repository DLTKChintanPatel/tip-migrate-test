import { Ng2StateDeclaration } from "@uirouter/angular";
import { ViewTransactionsListComponent } from "./viewTransactionsList.component";

export const viewTransactionsListState: Ng2StateDeclaration = {
    name: 'app.viewtransactions.viewtransactionslist',
    url: '/viewTransactionsList',
    component: ViewTransactionsListComponent
}
