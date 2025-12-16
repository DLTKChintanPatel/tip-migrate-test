import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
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

export const ViewTransactionsRoute = applyUnsavedChangesGuard(routes);
