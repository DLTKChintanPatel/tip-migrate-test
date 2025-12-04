// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const correctiveActionRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./correctiveAction.component').then(m => m.CorrectiveActionComponent),
    children: [
      {
        path: '',
        redirectTo: 'calist',
        pathMatch: 'full'
      },
      {
        path: 'caactionhistory',
        loadComponent: () => import('./caActionHistory/caActionHistory.component').then(m => m.CaActionHistoryComponent)
      },
      {
        path: 'caapprovals',
        loadComponent: () => import('./caApprovals/caApprovals.component').then(m => m.CaApprovalsComponent)
      },
      {
        path: 'cacausecorrectiveaction',
        loadComponent: () => import('./caCauseCorrectiveAction/caCauseCorrectiveAction.component').then(m => m.CaCauseCorrectiveActionComponent)
      },
      {
        path: 'caclosure',
        loadComponent: () => import('./caClosure/caClosure.component').then(m => m.CaClosureComponent)
      },
      {
        path: 'cadiscrepancy',
        loadComponent: () => import('./caDiscrepancy/caDiscrepancy.component').then(m => m.CaDiscrepancyComponent)
      },
      {
        path: 'cafollowup',
        loadComponent: () => import('./caFollowUp/caFollowUp.component').then(m => m.CaFollowUpComponent)
      },
      {
        path: 'caidentification',
        loadComponent: () => import('./caIdentification/caIdentification.component').then(m => m.CaIdentificationComponent)
      },
      {
        path: 'calist',
        loadComponent: () => import('./caList/caList.component').then(m => m.CaListComponent)
      },
      {
        path: 'cataskplan',
        loadComponent: () => import('./caTaskPlan/caTaskPlan.component').then(m => m.CaTaskPlanComponent)
      },
      {
        path: 'canotificationtemplate',
        loadComponent: () => import('./caAdministration/caNotificationTemplate/caNotificationTemplate.component').then(m => m.CaNotificationTemplate)
      }
    ]
  }
];
