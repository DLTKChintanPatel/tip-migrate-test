import { Routes } from "@angular/router";
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

const routes: Routes = [{
    path: "",
    loadComponent: () => import('./apqProcessReportType.component').then(m => m.ApqProcessReportType),
    children: [
        {
            path: '',
            redirectTo: 'apqprocessreporttypelist',
            pathMatch: 'full'
        },
        {
            path: 'apqprocessreporttypelist',
            loadComponent: () => import('./apqProcessReportTypeList/apqProcessReportTypeList.component').then(m => m.ApqProcessReportTypeList)
        },
        {
            path: 'apqprocessreporttypegeneral',
            loadComponent: () => import('./apqProcessReportTypeGeneral/apqProcessReportTypeGeneral.component').then(m => m.ApqProcessReportTypeGeneral)
        },
        {
            path: 'apqprocessreporttypeintroduction',
            loadComponent: () => import('./apqProcessReportTypeIntroduction/apqProcessReportTypeIntroduction.component').then(m => m.ApqProcessReportTypeIntroduction)
        },
        {
            path: 'apqprocessreporttypebodyandclosing',
            loadComponent: () => import('./apqProcessReportTypeBodyAndClosing/apqProcessReportTypeBodyAndClosing.component').then(m => m.ApqProcessReportTypeBodyAndClosing)
        }
    ]
}];

export const ApqProcessReportTypeRoute = applyUnsavedChangesGuard(routes);