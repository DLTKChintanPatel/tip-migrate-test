// MIGRATION: Converted from UI-Router to Angular Router
import { Routes } from '@angular/router';

export const businessUnitInterfaceRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./businessUnitInterface.component').then(m => m.BusinessUnitInterfaceComponent),
    children: [
      {
        path: '',
        redirectTo: 'businessunitgeneralinterface',
        pathMatch: 'full'
      },
      {
        path: 'businessunitgeneralinterface',
        loadComponent: () => import('./businessUnitGeneralInterface/businessUnitGeneralInterface.component').then(m => m.BusinessUnitGeneralInterfaceComponent)
      },
      {
        path: 'businessunitautomationinterface',
        loadComponent: () => import('./businessUnitAutomationInterface/businessUnitAutomationInterface.component').then(m => m.BusinessUnitAutomationInterfaceComponent)
      },
      {
        path: 'businessunitdeltekinterface',
        loadComponent: () => import('./businessUnitDeltekInterface/businessUnitDeltekInterface.component').then(m => m.BusinessUnitDeltekInterfaceComponent)
      },
      {
        path: 'businessunitoracleinterface',
        loadComponent: () => import('./businessUnitOracleInterface/businessUnitOracleInterface.component').then(m => m.BusinessUnitOracleInterfaceComponent)
      },
      {
        path: 'businessunitoutboundinterface',
        loadComponent: () => import('./businessUnitOutboundInterface/businessUnitOutboundInterface.component').then(m => m.BusinessUnitOutboundInterfaceComponent)
      }
    ]
  }
];
