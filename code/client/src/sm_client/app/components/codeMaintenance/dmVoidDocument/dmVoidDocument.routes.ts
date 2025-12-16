import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./dmVoidDocument.component').then(m => m.DmVoidDocument),
    children: [
        {
            path: "",
            redirectTo: 'dmvoiddocumentquery',
            pathMatch: 'full'
        },
        {
            path: 'dmvoiddocumentquery',
            loadComponent: () => import('./dmVoidDocumentQuery/dmVoidDocumentQuery.component').then(m => m.DmVoidDocumentQuery)
        },
        {
            path: 'dmvoiddocumentlist',
            loadComponent: () => import('./dmVoidDocumentList/dmVoidDocumentList.component').then(m => m.DmVoidDocumentList)
        },
        {
            path: 'dmvoiddocumentform',
            loadComponent: () => import('./dmVoidDocumentFormView/dmVoidDocumentFormView.component').then(m => m.DmVoidDocumentFormView)
        }
    ]
}];

export const DmVoidDocumentRoute = applyUnsavedChangesGuard(routes);
