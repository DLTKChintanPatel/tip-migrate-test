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
        loadComponent: () => import('./ncVoidQuery/ncVoidQuery.component').then(m => m.NcVoidQuery),
        data: { 
          title: 'NC Void Query',
          breadcrumb: 'Query'
        }
      },
      {
        path: 'list',
        loadComponent: () => import('./ncVoidList/ncVoidList.component').then(m => m.NcVoidList),
        data: { 
          title: 'NC Void List',
          breadcrumb: 'List'
        }
      },
      {
        path: 'form',
        loadComponent: () => import('./ncVoidFormView/ncVoidFormView.component').then(m => m.NcVoidFormView),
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