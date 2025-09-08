import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { IpInspectComponent } from './ipInspect.component';

/**
 * IP Inspection Router configuration
 * 
 * Converted from UI-Router states:
 * - app.ipinspect (abstract) -> /ip-inspection (container)
 * - app.ipinspect.ipinspectlist -> /ip-inspection/list
 * - app.ipinspect.ipinspectident -> /ip-inspection/ipinspectident
 * - app.ipinspect.ipinspectinspect -> /ip-inspection/ipinspectinspect
 * - app.ipinspect.ipinspectresult -> /ip-inspection/ipinspectresult
 * - app.ipinspect.iptypelist -> /ip-inspection/iptypelist
 * - app.ipinspect.ipinspectcreateui -> /ip-inspection/ipinspectcreateui
 * 
 * Migration Status: Angular 20 Optimized with loadComponent and Component Input Binding
 */
export const routes: Routes = [
  {
    path: '',
    component: IpInspectComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
      {
        path: 'list',
        loadComponent: () => import('./ipInspectList/ipInspectList.component').then(m => m.IpInspectListComponent)
      },
      {
        path: 'ipinspectident',
        loadComponent: () => import('./ipInspectIdent/ipInspectIdent.component').then(m => m.IpInspectIdent)
      },
      {
        path: 'ipinspectinspect',
        loadComponent: () => import('./ipInspectInspect/ipInspectInspect.component').then(m => m.IpInspectInspect)
      },
      {
        path: 'ipinspectresult',
        loadComponent: () => import('./ipInspectResult/ipInspectResult.component').then(m => m.IpInspectResultComponent)
      },
      {
        path: 'iptypelist',
        loadComponent: () => import('./ipTypeList/ipTypeList.component').then(m => m.IpTypeList)
      },
      {
        path: 'ipinspectcreateui',
        loadComponent: () => import('./ipInspectCreateUi/ipInspectCreateUi.component').then(m => m.IpInspectCreateUi)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class IpInspectRoutingModule { }

// Routes are now exported directly for use with provideRouter() in app.config.ts