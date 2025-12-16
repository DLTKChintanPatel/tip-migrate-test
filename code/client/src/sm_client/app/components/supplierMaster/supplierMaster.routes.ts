import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./supplierMaster.component').then(m => m.SupplierMasterComponent),
        children: [
            {
                path: '',
                redirectTo: 'supplierquery',
                pathMatch: 'full'
            },
            {
                path: 'supplierquery',
                loadComponent: () => import('./supplierQuery/supplierQuery.component').then(m => m.SupplierQueryComponent)
            },
            {
                path: 'smgeneral',
                loadComponent: () => import('./smGeneral/smGeneral.component').then(m => m.SmGeneralComponent)
            },
            {
                path: 'smaddress',
                loadComponent: () => import('./smAddress/smAddress.component').then(m => m.SmAddressComponent)
            },
            {
                path: 'smcommodity',
                loadComponent: () => import('./smCommodity/smCommodity.component').then(m => m.SmCommodityComponent)
            },
            {
                path: 'smcurrentrating',
                loadComponent: () => import('./smCurrentRating/smCurrentRating.component').then(m => m.SmCurrentRatingComponent)
            },
            {
                path: 'smratinghistory',
                loadComponent: () => import('./smRatingHistory/smRatingHistory.components').then(m => m.SmRatingHistoryComponent)
            },
            {
                path: 'smqualitativeanalysis',
                loadComponent: () => import('./smQualitativeAnalysis/smQualitativeAnalysis.component').then(m => m.SmQualitativeAnalysisComponent)
            },
            {
                path: 'smpartstatus',
                loadComponent: () => import('./smPartStatus/smPartStatus.component').then(m => m.SmPartStatusComponent)
            },
            {
                path: 'smpartcertification',
                loadComponent: () => import('./smPartCertification/smPartCertification.component').then(m => m.SmPartCertificationComponent)
            },
            {
                path: 'smprocesscapability',
                loadComponent: () => import('./smProcessCapability/smProcessCapability.component').then(m => m.SmProcessCapabilityComponent)
            },
            {
                path: 'smstatusupdate',
                loadComponent: () => import('./smStatusUpdate/smStatusUpdate.component').then(m => m.SmStatusUpdateComponent)
            },
            {
                path: 'smsurveyresults',
                loadComponent: () => import('./smSurveyResults/smSurveyResults.component').then(m => m.SmSurveyResultsComponent)
            },
            {
                path: 'smassociateddocuments',
                loadComponent: () => import('./smAssociatedDocuments/smAssociatedDocuments.component').then(m => m.SmAssociatedDocumentsComponent)
            },
            {
                path: 'smassociatedsubtiers',
                loadComponent: () => import('./smAssociatedSubtiers/smAssociatedSubtiers.component').then(m => m.SmAssociatedSubtiersComponent)
            },
            {
                path: 'smreportsetup',
                loadComponent: () => import('./smReportSetup/smReportSetup.component').then(m => m.SmReportSetupComponent)
            },
            {
                path: 'smsupplierrecovery',
                loadComponent: () => import('../supplierManagement/supplierRecovery/supplierRecovery.component').then(m => m.SupplierRecoveryComponent)
            }
        ]
    }
];

export const SupplierMasterRoute = applyUnsavedChangesGuard(routes);
