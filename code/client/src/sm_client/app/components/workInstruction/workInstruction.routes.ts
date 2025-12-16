import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Work Instruction Routes
 *
 * Comprehensive routing for work instruction module including:
 * - Work instruction query and list views
 * - Specific instructions management (data and list)
 * - Specific criteria configuration (formview, list, review, usage)
 * - Work instruction step relations with nested instructions and criteria
 * - Work order step relations with nested instructions, criteria, and approval
 * - Work order approval
 *
 * Complex nested structure with up to 3 levels of children in some routes.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./workInstruction.component').then(m => m.WorkInstructionController),
    children: [
      // Work Instruction Query
      {
        path: 'workinstructionquery',
        loadComponent: () => import('./workInstructionQuery/workInstructionQuery.component').then(m => m.WorkInstructionQueryComponent)
      },

      // Work Instruction List
      {
        path: 'workinstructionlist',
        loadComponent: () => import('./workInstructionList/workInstructionList.component').then(m => m.WorkInstructionListComponent)
      },

      // Work Instruction Specific Instructions (2 children)
      {
        path: 'workinstructionspecificinstructions',
        loadComponent: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructions.component').then(m => m.WorkInstructionSpecificInstructionsComponent),
        children: [
          {
            path: 'workinstructionspecificinstructionsdata',
            loadComponent: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.component').then(m => m.WorkInstructionSpecificInstructionsDataComponent)
          },
          {
            path: 'workinstructionspecificinstructionslist',
            loadComponent: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component').then(m => m.WorkInstructionSpecificInstructionsListComponent)
          }
        ]
      },

      // Work Instruction Specific Criteria (4 children)
      // Note: Uses specificCriteria component from codeMaintenance module
      {
        path: 'workinstructionspecificcriteria',
        loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteria.component').then(m => m.SpecificCriteria),
        children: [
          {
            path: 'workinstructionspeccritformview',
            loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component').then(m => m.SpecificCriteriaFormView)
          },
          {
            path: 'workinstructionspeccritlist',
            loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component').then(m => m.SpecificCriteriaList)
          },
          {
            path: 'workinstructionspeccritreview',
            loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component').then(m => m.SpecificCriteriaReview)
          },
          {
            path: 'workinstructionspeccritusage',
            loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component').then(m => m.SpecificCriteriaUsage)
          }
        ]
      },

      // Work Instruction Step Relation (2 children with deep nesting)
      {
        path: 'workinstructionsteprelation',
        loadComponent: () => import('./workInstructionStepRelation/workInstructionStepRelation.component').then(m => m.WorkInstructionStepRelationComponent),
        children: [
          // Specific Instructions within Step Relation (2 grandchildren)
          {
            path: 'workinstructionstepspecificinstructions',
            loadComponent: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructions.component').then(m => m.WorkInstructionSpecificInstructionsComponent),
            children: [
              {
                path: 'workinstructionstepspecificinstructionsdata',
                loadComponent: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.component').then(m => m.WorkInstructionSpecificInstructionsDataComponent)
              },
              {
                path: 'workinstructionstepspecificinstructionslist',
                loadComponent: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component').then(m => m.WorkInstructionSpecificInstructionsListComponent)
              }
            ]
          },
          // Specific Criteria within Step Relation (4 grandchildren)
          {
            path: 'workinstructionstepspecificcriteria',
            loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteria.component').then(m => m.SpecificCriteria),
            children: [
              {
                path: 'workinstructionstepspeccritformview',
                loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component').then(m => m.SpecificCriteriaFormView)
              },
              {
                path: 'workinstructionstepspeccritlist',
                loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component').then(m => m.SpecificCriteriaList)
              },
              {
                path: 'workinstructionstepspeccritreview',
                loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component').then(m => m.SpecificCriteriaReview)
              },
              {
                path: 'workinstructionstepspeccritusage',
                loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component').then(m => m.SpecificCriteriaUsage)
              }
            ]
          }
        ]
      },

      // Work Order Step Relation (3 children with deep nesting)
      {
        path: 'workordersteprelation',
        loadComponent: () => import('./workOrderStepRelation/workOrderStepRelation.component').then(m => m.WorkOrderStepRelationComponent),
        children: [
          // Specific Instructions within Work Order Step Relation (2 grandchildren)
          {
            path: 'workorderstepspecificinstructions',
            loadComponent: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructions.component').then(m => m.WorkInstructionSpecificInstructionsComponent),
            children: [
              {
                path: 'workorderstepspecificinstructionsdata',
                loadComponent: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructionsData/workInstructionSpecificInstructionsData.component').then(m => m.WorkInstructionSpecificInstructionsDataComponent)
              },
              {
                path: 'workorderstepspecificinstructionslist',
                loadComponent: () => import('./workInstructionSpecificInstructions/workInstructionSpecificInstructionsList/workInstructionSpecificInstructionsList.component').then(m => m.WorkInstructionSpecificInstructionsListComponent)
              }
            ]
          },
          // Specific Criteria within Work Order Step Relation (4 grandchildren)
          {
            path: 'workorderstepspecificcriteria',
            loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteria.component').then(m => m.SpecificCriteria),
            children: [
              {
                path: 'workorderstepspeccritformview',
                loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaFormView/specificCriteriaFormView.component').then(m => m.SpecificCriteriaFormView)
              },
              {
                path: 'workorderstepspeccritlist',
                loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaList/specificCriteriaList.component').then(m => m.SpecificCriteriaList)
              },
              {
                path: 'workorderstepspeccritreview',
                loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaReview/specificCriteriaReview.component').then(m => m.SpecificCriteriaReview)
              },
              {
                path: 'workorderstepspeccritusage',
                loadComponent: () => import('../codeMaintenance/specificCriteria/specificCriteriaUsage/specificCriteriaUsage.component').then(m => m.SpecificCriteriaUsage)
              }
            ]
          },
          // Work Order Approval within Work Order Step Relation
          {
            path: 'workorderstepworkorderapproval',
            loadComponent: () => import('./workOrderApproval/workOrderApproval.component').then(m => m.WorkOrderApprovalComponent)
          }
        ]
      },

      // Work Order Approval (standalone)
      {
        path: 'workorderapproval',
        loadComponent: () => import('./workOrderApproval/workOrderApproval.component').then(m => m.WorkOrderApprovalComponent)
      }
    ]
  }
];

export const WorkInstructionRoute = applyUnsavedChangesGuard(routes);
