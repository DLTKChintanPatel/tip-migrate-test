import { Routes } from '@angular/router';

export const BusinessUnitSetupRoute: Routes = [
  {
    path: 'businessunitsetup',
    loadComponent: () => import('./businessUnitSetup.component').then(m => m.BusinessUnitSetupComponent),
    children: [
      {
        path: '',
        redirectTo: 'businessunitlist',
        pathMatch: 'full'
      },
      {
        path: 'businessunitlist',
        loadComponent: () => import('./businessUnitList/businessUnitList.component').then(m => m.BusinessUnitListComponent)
      },
      {
        path: 'businessunitactivation',
        loadComponent: () => import('./businessUnitActivation/businessUnitActivation.component').then(m => m.BusinessUnitActivationComponent)
      },
      {
        path: 'businessunitsetupdetails',
        loadComponent: () => import('./businessUnitSetupDetails/businessUnitSetupDetails.component').then(m => m.BusinessUnitSetupDetailsComponent)
      },
      {
        path: 'businessunitintegration',
        loadComponent: () => import('./businessUnitIntegration/businessUnitIntegration.component').then(m => m.BusinessUnitIntegrationComponent)
      },
      // Business Unit Cron Scheduler - 6-level deep nesting
      {
        path: 'businessunitcronscheduler',
        loadComponent: () => import('./businessUnitCronSchedular/businessUnitCronSchedular.component').then(m => m.BusinessUnitCronSchedularComponent),
        children: [
          {
            path: '',
            redirectTo: 'businessunitsrmonthlyresult',
            pathMatch: 'full'
          },
          {
            path: 'businessunitautosampling',
            loadComponent: () => import('./businessUnitCronSchedular/businessUnitAutoSampling/businessUnitAutoSampling.component').then(m => m.BusinessUnitAutoSamplingComponent),
            children: [
              {
                path: '',
                redirectTo: 'schedule',
                pathMatch: 'full'
              },
              {
                path: 'schedule',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitAutoSampling/schedule/schedule.component').then(m => m.ScheduleComponent)
              },
              {
                path: 'agentlog',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitAutoSampling/agentLog/agentLog.component').then(m => m.AgentLogComponent)
              }
            ]
          },
          {
            path: 'businessunitdpmresults',
            loadComponent: () => import('./businessUnitCronSchedular/BusinessUnitDpmResults/businessUnitDpmResults.component').then(m => m.BusinessUnitDpmResultsComponent),
            children: [
              {
                path: '',
                redirectTo: 'schedule',
                pathMatch: 'full'
              },
              {
                path: 'schedule',
                loadComponent: () => import('./businessUnitCronSchedular/BusinessUnitDpmResults/schedule/schedule.component').then(m => m.ScheduleComponent)
              },
              {
                path: 'agentlog',
                loadComponent: () => import('./businessUnitCronSchedular/BusinessUnitDpmResults/agentLog/agentLog.component').then(m => m.AgentLogComponent)
              }
            ]
          },
          {
            path: 'businessunitemailintegration',
            loadComponent: () => import('./businessUnitCronSchedular/businessUnitEmailIntegration/businessUnitEmailIntegration.component').then(m => m.BusinessUnitEmailIntegrationComponent),
            children: [
              {
                path: '',
                redirectTo: 'emailintegrationsmtpconfig',
                pathMatch: 'full'
              },
              {
                path: 'emailintegrationsmtpconfig',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitEmailIntegration/emailIntegrationSmtpConfiguration/emailIntegrationSmtpConfiguration.component').then(m => m.EmailIntegrationSmtpConfigurationComponent)
              },
              {
                path: 'emailintegrationeventviewer',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitEmailIntegration/emailIntegrationEventViewer/emailIntegrationEventViewer.component').then(m => m.EmailIntegrationEventViewerComponent)
              },
              {
                path: 'emailintegrationescalation',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitEmailIntegration/emailIntegrationEscalation/emailIntegrationEscalation.component').then(m => m.EmailIntegrationEscalationComponent),
                children: [
                  {
                    path: '',
                    redirectTo: 'schedule',
                    pathMatch: 'full'
                  },
                  {
                    path: 'schedule',
                    loadComponent: () => import('./businessUnitCronSchedular/businessUnitEmailIntegration/emailIntegrationEscalation/schedule/schedule.component').then(m => m.ScheduleComponent)
                  },
                  {
                    path: 'agentlog',
                    loadComponent: () => import('./businessUnitCronSchedular/businessUnitEmailIntegration/emailIntegrationEscalation/agentLog/agentLog.component').then(m => m.AgentLogComponent)
                  }
                ]
              }
            ]
          },
          {
            path: 'businessunitlabordatasync',
            loadComponent: () => import('./businessUnitCronSchedular/businessUnitLaborDataSync/businessUnitLaborDataSync.component').then(m => m.BusinessUnitLaborDataSyncComponent),
            children: [
              {
                path: '',
                redirectTo: 'schedule',
                pathMatch: 'full'
              },
              {
                path: 'schedule',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitLaborDataSync/schedule/schedule.component').then(m => m.ScheduleComponent)
              },
              {
                path: 'agentlog',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitLaborDataSync/agentLog/agentLog.component').then(m => m.AgentLogComponent)
              },
              {
                path: 'maintainence',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitLaborDataSync/maintainence/maintainence.component').then(m => m.MaintainenceComponent)
              },
              {
                path: 'options',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitLaborDataSync/options/options.component').then(m => m.OptionsComponent)
              }
            ]
          },
          {
            path: 'businessunitletterdistribution',
            loadComponent: () => import('./businessUnitCronSchedular/BusinessUnitLetterDistribution/businessUnitLetterDistribution.component').then(m => m.BusinessUnitLetterDistributionComponent),
            children: [
              {
                path: '',
                redirectTo: 'schedule',
                pathMatch: 'full'
              },
              {
                path: 'schedule',
                loadComponent: () => import('./businessUnitCronSchedular/BusinessUnitLetterDistribution/schedule/schedule.component').then(m => m.ScheduleComponent)
              },
              {
                path: 'agentlog',
                loadComponent: () => import('./businessUnitCronSchedular/BusinessUnitLetterDistribution/agentLog/agentLog.component').then(m => m.AgentLogComponent)
              }
            ]
          },
          {
            path: 'businessunitpodetail',
            loadComponent: () => import('./businessUnitCronSchedular/businessUnitPoDetail/businessUnitPoDetail.component').then(m => m.BusinessUnitPoDetailComponent),
            children: [
              {
                path: '',
                redirectTo: 'schedule',
                pathMatch: 'full'
              },
              {
                path: 'schedule',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitPoDetail/schedule/schedule.component').then(m => m.ScheduleComponent)
              },
              {
                path: 'agentlog',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitPoDetail/agentLog/agentLog.component').then(m => m.AgentLogComponent)
              },
              {
                path: 'options',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitPoDetail/options/options.component').then(m => m.OptionsComponent)
              }
            ]
          },
          {
            path: 'businessunitriroutings',
            loadComponent: () => import('./businessUnitCronSchedular/businessUnitRiRoutings/businessUnitRiRoutings.component').then(m => m.BusinessUnitRiRoutingsComponent),
            children: [
              {
                path: '',
                redirectTo: 'schedule',
                pathMatch: 'full'
              },
              {
                path: 'schedule',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitRiRoutings/schedule/schedule.component').then(m => m.ScheduleComponent)
              },
              {
                path: 'agentlog',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitRiRoutings/agentLog/agentLog.component').then(m => m.AgentLogComponent)
              },
              {
                path: 'options',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitRiRoutings/options/options.component').then(m => m.OptionsComponent)
              }
            ]
          },
          {
            path: 'businessunitsrmonthlyresult',
            loadComponent: () => import('./businessUnitCronSchedular/businessUnitSrMonthlyResult/businessUnitSrMonthlyResult.component').then(m => m.BusinessUnitSrMonthlyResultComponent),
            children: [
              {
                path: '',
                redirectTo: 'agentlog',
                pathMatch: 'full'
              },
              {
                path: 'schedule',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitSrMonthlyResult/schedule/schedule.component').then(m => m.ScheduleComponent)
              },
              {
                path: 'agentlog',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitSrMonthlyResult/agentLog/agentLog.component').then(m => m.AgentLogComponent)
              },
              {
                path: 'calculatesr',
                loadComponent: () => import('./businessUnitCronSchedular/businessUnitSrMonthlyResult/calculateSr/calculateSr.component').then(m => m.CalculateSrComponent)
              }
            ]
          }
        ]
      },
      // Business Unit Interface Module
      {
        path: 'businessunitinterface',
        loadComponent: () => import('./businessUnitInterface/businessUnitInterface.component').then(m => m.BusinessUnitInterfaceComponent),
        children: [
          {
            path: '',
            redirectTo: 'businessunitgeneralinterface',
            pathMatch: 'full'
          },
          {
            path: 'businessunitgeneralinterface',
            loadComponent: () => import('./businessUnitInterface/businessUnitGeneralInterface/businessUnitGeneralInterface.component').then(m => m.BusinessUnitGeneralInterfaceComponent)
          },
          {
            path: 'businessunitautomationinterface',
            loadComponent: () => import('./businessUnitInterface/businessUnitAutomationInterface/businessUnitAutomationInterface.component').then(m => m.BusinessUnitAutomationInterfaceComponent)
          },
          {
            path: 'businessunitdeltekinterface',
            loadComponent: () => import('./businessUnitInterface/businessUnitDeltekInterface/businessUnitDeltekInterface.component').then(m => m.BusinessUnitDeltekInterfaceComponent)
          },
          {
            path: 'businessunitoracleinterface',
            loadComponent: () => import('./businessUnitInterface/businessUnitOracleInterface/businessUnitOracleInterface.component').then(m => m.BusinessUnitOracleInterfaceComponent)
          },
          {
            path: 'businessunitoutboundinterface',
            loadComponent: () => import('./businessUnitInterface/businessUnitOutboundInterface/businessUnitOutboundInterface.component').then(m => m.BusinessUnitOutboundInterfaceComponent)
          }
        ]
      }
    ]
  }
];
