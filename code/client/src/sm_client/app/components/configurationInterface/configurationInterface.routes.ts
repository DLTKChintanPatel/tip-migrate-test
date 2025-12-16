import { Routes } from '@angular/router';
import { applyUnsavedChangesGuard } from '../../services/route-guard-helper';

const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./configurationInterface.component').then(m => m.ConfigurationInterfaceComponent),
    children: [
      {
        path: '',
        redirectTo: 'agentlog',
        pathMatch: 'full'
      },
      {
        path: 'agentlog',
        loadComponent: () => import('./agentLog/agentLog.component').then(m => m.AgentLogComponent)
      },
      {
        path: 'hostmapping',
        loadComponent: () => import('./hostMapping/hostMapping.component').then(m => m.HostMappingComponent)
      },
      {
        path: 'maintainence',
        loadComponent: () => import('./maintainence/maintainence.component').then(m => m.MaintainenceComponent)
      },
      {
        path: 'options',
        loadComponent: () => import('./options/options.component').then(m => m.OptionsComponent)
      },
      {
        path: 'overwritesettings',
        loadComponent: () => import('./overwriteSettings/overwriteSettings.component').then(m => m.OverwriteSettingsComponent)
      },
      {
        path: 'schedule',
        loadComponent: () => import('./schedule/schedule.component').then(m => m.ScheduleComponent)
      }
    ]
  }
];

export const configurationInterfaceRoute = applyUnsavedChangesGuard(routes);
