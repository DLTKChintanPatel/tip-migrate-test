import { Routes } from '@angular/router';

export const TraceableConfigurationRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./traceableConfiguration.component').then(m => m.TraceableConfiguration),
    children: [
      {
        path: '',
        redirectTo: 'tclist',
        pathMatch: 'full'
      },

      // TC List (default view)
      {
        path: 'tclist',
        loadComponent: () => import('./tcList/tcList.component').then(m => m.TcList)
      },

      // TC Detail
      {
        path: 'tcdetail',
        loadComponent: () => import('./tcDetail/tcDetail.component').then(m => m.TcDetail)
      },

      // Device Approval
      {
        path: 'deviceapproval',
        loadComponent: () => import('./deviceApproval/deviceApproval.component').then(m => m.DeviceApproval)
      },

      // TC Mass Data Entry
      {
        path: 'tcmassdataentry',
        loadComponent: () => import('./tcMassDataEntry/tcMassDataEntry.component').then(m => m.TcMassDataEntry)
      },

      // TC Manage Indenture (8 nested children)
      {
        path: 'tcmanageindenture',
        loadComponent: () => import('./tcManageIndenture/tcManageIndenture.component').then(m => m.TcManageIndentureComponent),
        children: [
          {
            path: '',
            redirectTo: 'tcmanageindentureconfig',
            pathMatch: 'full'
          },
          {
            path: 'tcmanageindentureconfig',
            loadComponent: () => import('./tcManageIndenture/tcManageIndentureConfig/tcManageIndentureConfig.component').then(m => m.TcManageIndentureConfigComponent)
          },
          {
            path: 'tcmanageindenturedm',
            loadComponent: () => import('./tcManageIndenture/tcManageIndentureDm/tcManageIndentureDm.component').then(m => m.TcManageIndentureDmComponent)
          },
          {
            path: 'tcmanageindentureip',
            loadComponent: () => import('./tcManageIndenture/tcManageIndentureIp/tcManageIndentureIp.component').then(m => m.TcManageIndentureIpComponent)
          },
          {
            path: 'tcmanageindenturenc',
            loadComponent: () => import('./tcManageIndenture/tcManageIndentureNc/tcManageIndentureNc.component').then(m => m.TcManageIndentureNcComponent)
          },
          {
            path: 'tcmanageindentureri',
            loadComponent: () => import('./tcManageIndenture/tcManageIndentureRi/tcManageIndentureRi.component').then(m => m.TcManageIndentureRiComponent)
          },
          {
            path: 'tcmanageindenturerouting',
            loadComponent: () => import('./tcManageIndenture/tcManageIndentureRouting/tcManageIndentureRouting.component').then(m => m.TcManageIndentureRoutingComponent)
          },
          {
            path: 'tcmanageindentureti',
            loadComponent: () => import('./tcManageIndenture/tcManageIndentureTi/tcManageIndentureTi.component').then(m => m.TcManageIndentureTiComponent)
          },
          {
            path: 'tcmanageindentureeventhistory',
            loadComponent: () => import('./tcManageIndenture/tcManageIndentureEventHistory/tcManageIndentureEventHistory.component').then(m => m.TcManageIndentureEventHistoryComponent)
          }
        ]
      }
    ]
  }
];
