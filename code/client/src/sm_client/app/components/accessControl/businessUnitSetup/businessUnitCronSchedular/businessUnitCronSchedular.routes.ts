import { applyUnsavedChangesGuard } from '../../../../services/route-guard-helper';
import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./businessUnitCronSchedular.component').then(m => m.BusinessUnitCronSchedularComponent),
    children: [
      {
        path: '',
        redirectTo: 'businessunitsrmonthlyresult',
        pathMatch: 'full'
      },
      {
        path: 'businessunitautosampling',
        loadComponent: () => import('./businessUnitAutoSampling/businessUnitAutoSampling.component').then(m => m.BusinessUnitAutoSamplingComponent),
        children: [
          {
            path: '',
            redirectTo: 'agentlog',
            pathMatch: 'full'
          },
          {
            path: 'schedule',
            loadComponent: () => import('./businessUnitAutoSampling/schedule/schedule.component').then(m => m.ScheduleComponent)
          },
          {
            path: 'agentlog',
            loadComponent: () => import('./businessUnitAutoSampling/agentLog/agentLog.component').then(m => m.AgentLogComponent)
          }
        ]
      },
      {
        path: 'businessunitdpmresults',
        loadComponent: () => import('./BusinessUnitDpmResults/businessUnitDpmResults.component').then(m => m.BusinessUnitDpmResultsComponent),
        children: [
          {
            path: '',
            redirectTo: 'agentlog',
            pathMatch: 'full'
          },
          {
            path: 'schedule',
            loadComponent: () => import('./BusinessUnitDpmResults/schedule/schedule.component').then(m => m.ScheduleComponent)
          },
          {
            path: 'agentlog',
            loadComponent: () => import('./BusinessUnitDpmResults/agentLog/agentLog.component').then(m => m.AgentLogComponent)
          }
        ]
      },
      {
        path: 'businessunitemailintegration',
        loadComponent: () => import('./businessUnitEmailIntegration/businessUnitEmailIntegration.component').then(m => m.BusinessUnitEmailIntegrationComponent),
        children: [
          {
            path: '',
            redirectTo: 'emailintegrationeventviewer',
            pathMatch: 'full'
          },
          {
            path: 'emailintegrationsmtpconfig',
            loadComponent: () => import('./businessUnitEmailIntegration/emailIntegrationSmtpConfiguration/emailIntegrationSmtpConfiguration.component').then(m => m.EmailIntegrationSmtpConfigurationComponent)
          },
          {
            path: 'emailintegrationeventviewer',
            loadComponent: () => import('./businessUnitEmailIntegration/emailIntegrationEventViewer/emailIntegrationEventViewer.component').then(m => m.EmailIntegrationEventViewerComponent)
          },
          {
            path: 'emailintegrationescalation',
            loadComponent: () => import('./businessUnitEmailIntegration/emailIntegrationEscalation/emailIntegrationEscalation.component').then(m => m.EmailIntegrationEscalationComponent),
            children: [
              {
                path: '',
                redirectTo: 'agentlog',
                pathMatch: 'full'
              },
              {
                path: 'schedule',
                loadComponent: () => import('./businessUnitEmailIntegration/emailIntegrationEscalation/schedule/schedule.component').then(m => m.ScheduleComponent)
              },
              {
                path: 'agentlog',
                loadComponent: () => import('./businessUnitEmailIntegration/emailIntegrationEscalation/agentLog/agentLog.component').then(m => m.AgentLogComponent)
              }
            ]
          }
        ]
      },
      {
        path: 'businessunitlabordatasync',
        loadComponent: () => import('./businessUnitLaborDataSync/businessUnitLaborDataSync.component').then(m => m.BusinessUnitLaborDataSyncComponent),
        children: [
          {
            path: '',
            redirectTo: 'agentlog',
            pathMatch: 'full'
          },
          {
            path: 'schedule',
            loadComponent: () => import('./businessUnitLaborDataSync/schedule/schedule.component').then(m => m.ScheduleComponent)
          },
          {
            path: 'agentlog',
            loadComponent: () => import('./businessUnitLaborDataSync/agentLog/agentLog.component').then(m => m.AgentLogComponent)
          },
          {
            path: 'maintainence',
            loadComponent: () => import('./businessUnitLaborDataSync/maintainence/maintainence.component').then(m => m.MaintainenceComponent)
          },
          {
            path: 'options',
            loadComponent: () => import('./businessUnitLaborDataSync/options/options.component').then(m => m.OptionsComponent)
          }
        ]
      },
      {
        path: 'businessunitletterdistribution',
        loadComponent: () => import('./BusinessUnitLetterDistribution/businessUnitLetterDistribution.component').then(m => m.BusinessUnitLetterDistributionComponent),
        children: [
          {
            path: '',
            redirectTo: 'agentlog',
            pathMatch: 'full'
          },
          {
            path: 'schedule',
            loadComponent: () => import('./BusinessUnitLetterDistribution/schedule/schedule.component').then(m => m.ScheduleComponent)
          },
          {
            path: 'agentlog',
            loadComponent: () => import('./BusinessUnitLetterDistribution/agentLog/agentLog.component').then(m => m.AgentLogComponent)
          }
        ]
      },
      {
        path: 'businessunitpodetail',
        loadComponent: () => import('./businessUnitPoDetail/businessUnitPoDetail.component').then(m => m.BusinessUnitPoDetailComponent),
        children: [
          {
            path: '',
            redirectTo: 'agentlog',
            pathMatch: 'full'
          },
          {
            path: 'schedule',
            loadComponent: () => import('./businessUnitPoDetail/schedule/schedule.component').then(m => m.ScheduleComponent)
          },
          {
            path: 'agentlog',
            loadComponent: () => import('./businessUnitPoDetail/agentLog/agentLog.component').then(m => m.AgentLogComponent)
          },
          {
            path: 'options',
            loadComponent: () => import('./businessUnitPoDetail/options/options.component').then(m => m.OptionsComponent)
          }
        ]
      },
      {
        path: 'businessunitriroutings',
        loadComponent: () => import('./businessUnitRiRoutings/businessUnitRiRoutings.component').then(m => m.BusinessUnitRiRoutingsComponent),
        children: [
          {
            path: '',
            redirectTo: 'agentlog',
            pathMatch: 'full'
          },
          {
            path: 'schedule',
            loadComponent: () => import('./businessUnitRiRoutings/schedule/schedule.component').then(m => m.ScheduleComponent)
          },
          {
            path: 'agentlog',
            loadComponent: () => import('./businessUnitRiRoutings/agentLog/agentLog.component').then(m => m.AgentLogComponent)
          },
          {
            path: 'options',
            loadComponent: () => import('./businessUnitRiRoutings/options/options.component').then(m => m.OptionsComponent)
          }
        ]
      },
      {
        path: 'businessunitsrmonthlyresult',
        loadComponent: () => import('./businessUnitSrMonthlyResult/businessUnitSrMonthlyResult.component').then(m => m.BusinessUnitSrMonthlyResultComponent),
        children: [
          {
            path: '',
            redirectTo: 'agentlog',
            pathMatch: 'full'
          },
          {
            path: 'schedule',
            loadComponent: () => import('./businessUnitSrMonthlyResult/schedule/schedule.component').then(m => m.ScheduleComponent)
          },
          {
            path: 'agentlog',
            loadComponent: () => import('./businessUnitSrMonthlyResult/agentLog/agentLog.component').then(m => m.AgentLogComponent)
          },
          {
            path: 'calculatesr',
            loadComponent: () => import('./businessUnitSrMonthlyResult/calculateSr/calculateSr.component').then(m => m.CalculateSrComponent)
          }
        ]
      }
    ]
  }
];

export const BusinessUnitCronSchedularRoute = applyUnsavedChangesGuard(routes);
