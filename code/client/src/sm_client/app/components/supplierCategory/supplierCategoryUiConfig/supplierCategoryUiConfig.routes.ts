import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./supplierCategoryUiConfig.component').then(m => m.SupplierCategoryUiConfigComponent),
        children: [
            {
                path: '',
                redirectTo: 'general',
                pathMatch: 'full'
            },
            {
                path: 'general',
                loadComponent: () => import('../../supplierMaster/smGeneral/smGeneral.component').then(m => m.SmGeneralComponent)
            },
            {
                path: 'address',
                loadComponent: () => import('../../supplierMaster/smAddress/smAddress.component').then(m => m.SmAddressComponent)
            },
            {
                path: 'currentrating',
                loadComponent: () => import('../../supplierMaster/smCurrentRating/smCurrentRating.component').then(m => m.SmCurrentRatingComponent)
            },
            {
                path: 'reportsetup',
                loadComponent: () => import('../../supplierMaster/smReportSetup/smReportSetup.component').then(m => m.SmReportSetupComponent)
            },
            {
                path: 'surveyresults',
                loadComponent: () => import('../../supplierMaster/smSurveyResults/smSurveyResults.component').then(m => m.SmSurveyResultsComponent)
            }
        ]
    }
];

export const SupplierCategoryUiConfigRoute = applyUnsavedChangesGuard(routes);
