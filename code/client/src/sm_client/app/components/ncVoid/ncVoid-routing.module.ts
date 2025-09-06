import { Routes } from '@angular/router';

import { NcVoid } from './ncVoid.component';

/**
 * NC Void Router configuration
 * 
 * Converted from UI-Router states:
 * - app.ncvoid (abstract) -> /ncvoid (container)
 * - app.ncvoid.ncvoidquery -> /ncvoid/query
 * - app.ncvoid.ncvoidlist -> /ncvoid/list
 * - app.ncvoid.ncvoidform -> /ncvoid/form
 * 
 * Migration Status: Phase 1 - Complete
 */
export const routes: Routes = [
  {
    path: '',
    component: NcVoid,
    children: [
      {
        path: '',
        redirectTo: 'query',
        pathMatch: 'full'
      },
      {
        path: 'query',
        data: { 
          title: 'NC Void Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        data: { 
          title: 'NC Void List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        data: { 
          title: 'NC Void Form',
          breadcrumb: 'Form'
        }
      }
    ],
  }
];

// Angular 20 Standalone Routes Export - NgModule pattern removed for optimization
// Routes are now exported directly for use with provideRouter() in app.config.ts