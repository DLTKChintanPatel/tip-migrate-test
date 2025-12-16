import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

/**
 * Shop Floor Execution (SFE) Routes
 *
 * Comprehensive routing for shop floor execution module including:
 * - SFE operations and work order management
 * - Test inspection and quality checks
 * - In-process inspection integration
 * - Nonconformance handling in SFE context
 * - Traceable configuration and device management
 * - Traceable element transactions
 *
 * This is one of the largest consolidated route files in the application,
 * handling 11 direct children with multiple levels of nesting.
 */
const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./shopFloorExecution.component').then(m => m.ShopFloorExecutionComponent),
    children: [
      // SFE List - Work Order List View
      {
        path: 'sfelist',
        loadComponent: () => import('./sfeList/sfeList.component').then(m => m.SfeListComponent)
      },

      // SFE Operations - Operation Execution
      {
        path: 'sfeoperations',
        loadComponent: () => import('./sfeOperations/sfeOperations.component').then(m => m.SfeOperationsComponent)
      },

      // SFE Order Status - Work Order Status Tracking
      {
        path: 'sfeorderstatus',
        loadComponent: () => import('./sfeOrderStatus/sfeOrderStatus.component').then(m => m.SfeOrderStatusComponent)
      },

      // SFE Instructions - Work Instructions Display
      {
        path: 'sfeinstructions',
        loadComponent: () => import('./sfeInstructions/sfeInstructions.component').then(m => m.SfeInstructionsComponent)
      },

      // SFE Test Inspect - Test and Inspection Module (3 children)
      {
        path: 'sfetestinspect',
        loadComponent: () => import('./sfeTestInspect/sfeTestInspect.component').then(m => m.SfeTestInspectComponent),
        children: [
          {
            path: 'sfetestinspectcreate',
            loadComponent: () => import('./sfeTestInspect/sfeTestInspectCreate/sfeTestInspectCreate.component').then(m => m.SfeTestInspectCreateComponent)
          },
          {
            path: 'sfetestinspectnccreate',
            loadComponent: () => import('./sfeTestInspect/sfeTestInspectNcCreate/sfeTestInspectNcCreate.component').then(m => m.SfeTestInspectNcCreateComponent)
          },
          {
            path: 'sfetestinspectlist',
            loadComponent: () => import('./sfeTestInspect/sfeTestInspectList/sfeTestInspectList.component').then(m => m.SfeTestInspectListComponent)
          }
        ]
      },

      // SFE IP Inspect - In-Process Inspection Integration (4 children)
      // Note: Uses ipInspect component from different module
      {
        path: 'sfeipinspect',
        loadComponent: () => import('../ipInspect/ipInspect.component').then(m => m.IpInspectComponent),
        children: [
          {
            path: 'sfeipinspectident',
            loadComponent: () => import('../ipInspect/ipInspectIdent/ipInspectIdent.component').then(m => m.IpInspectIdent)
          },
          {
            path: 'sfeipinspectlist',
            loadComponent: () => import('../ipInspect/ipInspectList/ipInspectList.component').then(m => m.IpInspectListComponent)
          },
          {
            path: 'sfeipinspectresult',
            loadComponent: () => import('../ipInspect/ipInspectResult/ipInspectResult.component').then(m => m.IpInspectResultComponent)
          },
          {
            path: 'sfeipinspectinspect',
            loadComponent: () => import('../ipInspect/ipInspectInspect/ipInspectInspect.component').then(m => m.IpInspectInspect)
          }
        ]
      },

      // SFE Nonconformance - NC Handling in SFE Context (9 children)
      // Note: Uses nonconformance component from different module
      {
        path: 'sfenonconformance',
        loadComponent: () => import('../nonconformance/nonconformance.component').then(m => m.NonconformanceComponent),
        children: [
          {
            path: 'sfenctaskplan',
            loadComponent: () => import('../nonconformance/ncTaskPlan/ncTaskPlan.component').then(m => m.NcTaskPlanComponent)
          },
          {
            path: 'sfenclist',
            loadComponent: () => import('../nonconformance/ncList/ncList.component').then(m => m.NcListComponent)
          },
          {
            path: 'sfencdisposition',
            loadComponent: () => import('../nonconformance/ncDisposition/ncDisposition.component').then(m => m.NcDispositionComponent)
          },
          {
            path: 'sfencclosure',
            loadComponent: () => import('../nonconformance/ncClosure/ncClosure.component').then(m => m.NcClosureComponent)
          },
          {
            path: 'sfenccausecorrectiveaction',
            loadComponent: () => import('../nonconformance/ncCauseCorrectiveAction/ncCauseCorrectiveAction.component').then(m => m.NcCauseCorrectiveActionComponent)
          },
          {
            path: 'sfencapprovals',
            loadComponent: () => import('../nonconformance/ncApprovals/ncApprovals.component').then(m => m.NcApprovalsComponent)
          },
          {
            path: 'sfencactionhistory',
            loadComponent: () => import('../nonconformance/ncActionHistory/ncActionHistory.component').then(m => m.NcActionHistoryComponent)
          },
          {
            path: 'sfencidentification',
            loadComponent: () => import('../nonconformance/ncIdentification/ncIdentification.component').then(m => m.NcIdentificationComponent)
          },
          {
            path: 'sfencdiscrepancy',
            loadComponent: () => import('../nonconformance/ncDiscrepancy/ncDiscrepancy.component').then(m => m.NcDiscrepancyComponent)
          }
        ]
      },

      // SFE Traceable Configuration - Device Configuration (5 children + 7 nested)
      // Note: Uses traceableConfiguration component from different module
      {
        path: 'sfetraceableconfiguration',
        loadComponent: () => import('../traceableConfiguration/traceableConfiguration.component').then(m => m.TraceableConfiguration),
        children: [
          {
            path: 'sfetcmassdataentry',
            loadComponent: () => import('../traceableConfiguration/tcMassDataEntry/tcMassDataEntry.component').then(m => m.TcMassDataEntry)
          },
          {
            path: 'sfetclist',
            loadComponent: () => import('../traceableConfiguration/tcList/tcList.component').then(m => m.TcList)
          },
          {
            path: 'sfedeviceapproval',
            loadComponent: () => import('../traceableConfiguration/deviceApproval/deviceApproval.component').then(m => m.DeviceApproval)
          },
          {
            path: 'sfetcdetail',
            loadComponent: () => import('../traceableConfiguration/tcDetail/tcDetail.component').then(m => m.TcDetail)
          },
          // TC Manage Indenture - Complex nested structure (7 grandchildren)
          {
            path: 'sfetcmanageindenture',
            loadComponent: () => import('../traceableConfiguration/tcManageIndenture/tcManageIndenture.component').then(m => m.TcManageIndentureComponent),
            children: [
              {
                path: 'sfetcmanageindentureconfig',
                loadComponent: () => import('../traceableConfiguration/tcManageIndenture/tcManageIndentureConfig/tcManageIndentureConfig.component').then(m => m.TcManageIndentureConfigComponent)
              },
              {
                path: 'sfetcmanageindenturedm',
                loadComponent: () => import('../traceableConfiguration/tcManageIndenture/tcManageIndentureDm/tcManageIndentureDm.component').then(m => m.TcManageIndentureDmComponent)
              },
              {
                path: 'sfetcmanageindentureip',
                loadComponent: () => import('../traceableConfiguration/tcManageIndenture/tcManageIndentureIp/tcManageIndentureIp.component').then(m => m.TcManageIndentureIpComponent)
              },
              {
                path: 'sfetcmanageindenturenc',
                loadComponent: () => import('../traceableConfiguration/tcManageIndenture/tcManageIndentureNc/tcManageIndentureNc.component').then(m => m.TcManageIndentureNcComponent)
              },
              {
                path: 'sfetcmanageindentureri',
                loadComponent: () => import('../traceableConfiguration/tcManageIndenture/tcManageIndentureRi/tcManageIndentureRi.component').then(m => m.TcManageIndentureRiComponent)
              },
              {
                path: 'sfetcmanageindenturerouting',
                loadComponent: () => import('../traceableConfiguration/tcManageIndenture/tcManageIndentureRouting/tcManageIndentureRouting.component').then(m => m.TcManageIndentureRoutingComponent)
              },
              {
                path: 'sfetcmanageindentureti',
                loadComponent: () => import('../traceableConfiguration/tcManageIndenture/tcManageIndentureTi/tcManageIndentureTi.component').then(m => m.TcManageIndentureTiComponent)
              }
            ]
          }
        ]
      },

      // SFE Transactions - Traceable Element Transactions (2 children)
      // Note: Uses traceableElementTransactions component from serialized test inspection module
      {
        path: 'sfetransactions',
        loadComponent: () => import('../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactions.component').then(m => m.TraceableElementTransactions),
        children: [
          {
            path: 'sfetraceableelementtransactionsformview',
            loadComponent: () => import('../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsFormView/traceableElementTransactionsFormView.component').then(m => m.TraceableElementTransactionsFormView)
          },
          {
            path: 'sfetraceableelementtransactionslist',
            loadComponent: () => import('../serializedTestInspection/snGeneral/traceableElementTransactions/traceableElementTransactionsList/traceableElementTransactionsList.component').then(m => m.TraceableElementTransactionsList)
          }
        ]
      }
    ]
  }
];

// Note: Most SFE routes are operational/transactional screens that may need guard protection
export const ShopFloorExecutionRoute = applyUnsavedChangesGuard(routes);
