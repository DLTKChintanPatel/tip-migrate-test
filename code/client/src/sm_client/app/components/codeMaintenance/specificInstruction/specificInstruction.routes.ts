import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../services/route-guard-helper';

/**
 * Specific Instruction Screen Routes (Tier 3)
 *
 * Defines routes for the Specific Instruction screen and its child views.
 * Colocated with the specificInstruction component for better maintainability.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./specificInstruction.component').then(m => m.SpecificInstructionComponent),
    children: [
      {
        path: '',
        redirectTo: 'specificinstructionquery',
        pathMatch: 'full'
      },
      {
        path: 'specificinstructiondetails',
        loadComponent: () => import('./specificInstructionDetails/specificInstructionDetails.component').then(m => m.SpecificInstructionDetailsComponent)
      },
      {
        path: 'specificinstructionquery',
        loadComponent: () => import('./specificInstructionQuery/specificInstructionQuery.component').then(m => m.SpecificInstructionQueryComponent)
      },
      {
        path: 'specificinstructionlist',
        loadComponent: () => import('./specificInstructionList/specificInstructionList.component').then(m => m.SpecificInstructionListComponent)
      },
      {
        path: 'specificinstructionapprovals',
        loadComponent: () => import('./specificInstructionApprovals/specificInstructionApprovals.component').then(m => m.SpecificInstructionApprovalsComponent)
      }
    ]
  }
];

export const SpecificInstructionRoute = applyUnsavedChangesGuard(routes);
