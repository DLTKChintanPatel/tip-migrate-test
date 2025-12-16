import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./failureModeEffects.component').then(m => m.FailureModeEffectsComponent),
    children: [
      {
        path: '',
        redirectTo: 'fmelist',
        pathMatch: 'full'
      },
      {
        path: 'fmelist',
        loadComponent: () => import('./fmeList/fmeList.component').then(m => m.FmeListComponent)
      },
      {
        path: 'fmeidentification',
        loadComponent: () => import('./fmeIdentification/fmeIdentification.component').then(m => m.FmeIdentificationComponent)
      },
      {
        path: 'fmeprocessing',
        loadComponent: () => import('./fmeProcessing/fmeProcessing.component').then(m => m.FmeProcessingComponent)
      },
      {
        path: 'fmeclosure',
        loadComponent: () => import('./fmeClosure/fmeClosure.component').then(m => m.FmeClosureComponent)
      },
      {
        path: 'fmeapprovals',
        loadComponent: () => import('./fmeApprovals/fmeApprovals.component').then(m => m.FmeApprovalsComponent)
      },
      {
        path: 'fmeactionhistory',
        loadComponent: () => import('./fmeActionHistory/fmeActionHistory.component').then(m => m.FmeActionHistoryComponent)
      },
      {
        path: 'fmesubscription',
        loadComponent: () => import('./fmeSubscription/fme-subscription.component').then(m => m.FmeSubscriptionComponent)
      },
      {
        path: 'fmetaskplan',
        loadComponent: () => import('./fmeTaskPlan/fmeTaskPlan.component').then(m => m.FmeTaskPlanComponent)
      },
      {
        path: 'fmereports',
        loadChildren: () => import('./fmeReports/fmeReports.routes').then(m => m.FmeReportsRoutes)
      },
      {
        path: 'fmenotificationtemplate',
        loadChildren: () => import('./fmeAdministration/moduleSetup/fmeNotificationTemplate/fmeNotificationTemplate.routes').then(m => m.FmeNotificationTemplateRoutes)
      },
      {
        path: 'fmeprocessreporttype',
        loadChildren: () => import('./fmeAdministration/moduleSetup/fmeProcessReportType/fmeProcessReportType.routes').then(m => m.FmeProcessReportTypeRoutes)
      },
      {
        path: 'fmetype',
        loadChildren: () => import('./fmeAdministration/moduleSetup/fmeType/fmeType.routes').then(m => m.FmeTypeRoutes)
      }
    ]
  }
];

export const FailureModeEffectsRoutes = applyUnsavedChangesGuard(routes);
