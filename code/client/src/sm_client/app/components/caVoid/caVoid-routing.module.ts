import { Routes } from '@angular/router';

import { CaVoid } from './caVoid.component';

/**
 * CA Void Router configuration
 * 
 * Converted from UI-Router states:
 * - app.cavoid (abstract) -> /cavoid (container)
 * - app.cavoid.cavoidquery -> /cavoid/query
 * - app.cavoid.cavoidlist -> /cavoid/list
 * - app.cavoid.cavoidform -> /cavoid/form
 * 
 * Migration Status: Phase 1 - Complete
 */
export const routes: Routes = [
  {
    path: '',
    component: CaVoid,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        loadComponent: () => import('./caVoidQuery/caVoidQuery.component').then(m => m.CaVoidQuery),
        data: { 
          title: 'CA Void Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        loadComponent: () => import('./caVoidList/caVoidList.component').then(m => m.CaVoidList),
        data: { 
          title: 'CA Void List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        loadComponent: () => import('./caVoidFormView/caVoidFormView.component').then(m => m.CaVoidFormView),
        data: { 
          title: 'CA Void Form',
          breadcrumb: 'Form'
        }
      }
    ],
  }
];

// Angular 20 Standalone Routes Export - NgModule pattern removed for optimization
// Routes are now exported directly for use with provideRouter() in app.config.ts