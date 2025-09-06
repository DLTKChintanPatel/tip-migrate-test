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
        data: { 
          title: 'CA Void Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        data: { 
          title: 'CA Void List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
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