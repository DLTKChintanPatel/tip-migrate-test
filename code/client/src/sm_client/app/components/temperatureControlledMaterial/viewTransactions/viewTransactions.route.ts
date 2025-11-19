import { Routes } from "@angular/router";

export const ViewTransactionsRoute: Routes = [{
    path: "",
    loadComponent: () => import('./viewTransactions.component').then(m => m.ViewTransactionsComponent),
    children: [
        {
            path: '',
            redirectTo: 'viewtransactionslist',
            pathMatch: 'full'
        },
        {
            path: 'viewtransactionslist',
            loadComponent: () => import('./viewTransactionsList/viewTransactionsList.component').then(m => m.ViewTransactionsListComponent)
        }
    ]
}];
