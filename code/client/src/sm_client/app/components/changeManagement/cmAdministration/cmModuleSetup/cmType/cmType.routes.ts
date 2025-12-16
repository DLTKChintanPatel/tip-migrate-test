import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../../../../services/route-guard-helper';

/**
 * CM Type Configuration Routes (Tier 2)
 *
 * Comprehensive type configuration for Change Management module.
 * Similar to caType/chType patterns with multiple configuration sections.
 *
 * Route structure:
 * - List: Type listing view
 * - Activation: Type activation settings
 * - Comments: Comment configuration
 * - Integration: Integration settings (with 2 nested children)
 * - Notifications: Notification and escalation settings (with 2 nested children)
 * - Relations: Type relations and associations (with 4 nested children)
 * - UI Config: UI configuration for CM screens (with 3 nested children)
 * - Validation: Validation rules
 * - Void/Revision/Reassign: Type management operations
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./cmType.component').then(m => m.CmTypeComponent),
    children: [
      {
        path: '',
        redirectTo: 'cmtypelist',
        pathMatch: 'full'
      },

      // Type Activation
      {
        path: 'cmtypeactivation',
        loadComponent: () => import('./cmTypeActivation/cmTypeActivation.component').then(m => m.CmTypeActivationComponent)
      },

      // Type Comments
      {
        path: 'cmtypecomments',
        loadComponent: () => import('./cmTypeComments/cmTypeComments.component').then(m => m.CmTypeCommentsComponent)
      },

      // Type Integration (2 nested children)
      {
        path: 'cmtypeintegration',
        loadComponent: () => import('./cmTypeIntegration/cmTypeIntegration.component').then(m => m.CmTypeIntegrationComponent),
        children: [
          {
            path: '',
            redirectTo: 'cmtypeintegrationintegration',
            pathMatch: 'full'
          },
          {
            path: 'cmtypeintegrationintegration',
            loadComponent: () => import('./cmTypeIntegration/cmTypeIntegrationIntegration/cmTypeIntegrationIntegration.component').then(m => m.CmTypeIntegrationIntegrationComponent)
          },
          {
            path: 'cmtypemoduleintegration',
            loadComponent: () => import('./cmTypeIntegration/cmTypeModuleIntegration/cmTypeModuleIntegration.component').then(m => m.CmTypeModuleIntegrationComponent)
          }
        ]
      },

      // Type List (default view)
      {
        path: 'cmtypelist',
        loadComponent: () => import('./cmTypeList/cmTypeList.component').then(m => m.CmTypeListComponent)
      },

      // Type Notifications (2 nested children)
      {
        path: 'cmtypenotifications',
        loadComponent: () => import('./cmTypeNotifications/cmTypeNotifications.component').then(m => m.CmTypeNotificationsComponent),
        children: [
          {
            path: '',
            redirectTo: 'cmtypenotification',
            pathMatch: 'full'
          },
          {
            path: 'cmtypeescalation',
            loadComponent: () => import('./cmTypeNotifications/cmTypeEscalation/cmTypeEscalation.component').then(m => m.CmTypeEscalationComponent)
          },
          {
            path: 'cmtypenotification',
            loadComponent: () => import('./cmTypeNotifications/cmTypeNotification/cmTypeNotification.component').then(m => m.CmTypeNotificationComponent)
          }
        ]
      },

      // Type Relations (4 nested children)
      {
        path: 'cmtyperelations',
        loadComponent: () => import('./cmTypeRelations/cmTypeRelations.component').then(m => m.CmTypeRelationsComponent),
        children: [
          {
            path: '',
            redirectTo: 'cmtyperelapprovalgroup',
            pathMatch: 'full'
          },
          {
            path: 'cmtyperelapprovalgroup',
            loadComponent: () => import('./cmTypeRelations/cmTypeRelApprovalGroup/cmTypeRelApprovalGroup.component').then(m => m.CmTypeRelApprovalGroupComponent)
          },
          {
            path: 'cmtyperelcatype',
            loadComponent: () => import('./cmTypeRelations/cmTypeRelCaType/cmTypeRelCaType.component').then(m => m.CmTypeRelCaTypeComponent)
          },
          {
            path: 'cmtyperelprocessreport',
            loadComponent: () => import('./cmTypeRelations/cmTypeRelProcessReport/cmTypeRelProcessReport.component').then(m => m.CmTypeRelProcessReportComponent)
          },
          {
            path: 'cmtypereltaskplantemplate',
            loadComponent: () => import('./cmTypeRelations/cmTypeRelTaskPlanTemplate/cmTypeRelTaskPlanTemplate.component').then(m => m.CmTypeRelTaskPlanTemplateComponent)
          }
        ]
      },

      // Type UI Config (3 nested children)
      // Note: Uses CM main module components for UI configuration
      {
        path: 'cmtypeuiconfig',
        loadComponent: () => import('./uiConfig/uiConfig.component').then(m => m.CmTypeUiConfig),
        children: [
          {
            path: '',
            redirectTo: 'cmidentification',
            pathMatch: 'full'
          },
          {
            path: 'cmclosure',
            loadComponent: () => import('../../../cmClosure/cmClosure.component').then(m => m.CmClosureComponent)
          },
          {
            path: 'cmidentification',
            loadComponent: () => import('../../../cmIdentification/cmIdentification.component').then(m => m.CmIdentificationComponent)
          },
          {
            path: 'cmprocessing',
            loadComponent: () => import('../../../cmProcessing/cmProcessing.component').then(m => m.CmProcessingComponent)
          }
        ]
      },

      // Type Validation
      {
        path: 'cmtypevalidation',
        loadComponent: () => import('./cmTypeValidation/cmTypeValidation.component').then(m => m.CmTypeValidationComponent)
      },

      // Type Void/Revision/Reassign
      {
        path: 'cmtypevoidrevisionreassign',
        loadComponent: () => import('./cmTypeVoidRevisionReassign/cmTypeVoidRevisionReassign.component').then(m => m.CmTypeVoidRevisionReassignComponent)
      }
    ]
  }
];

export const CmTypeRoute = applyUnsavedChangesGuard(routes);
