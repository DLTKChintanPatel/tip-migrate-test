import { Routes } from '@angular/router';

export const ComplaintCodeRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./complaintCode.component').then(m => m.ComplaintCode),
    children: [
      {
        path: '',
        redirectTo: 'complaintcodequery',
        pathMatch: 'full'
      },
      {
        path: 'complaintcodequery',
        loadComponent: () => import('./complaintCodeQuery/complaintCodeQuery.component').then(m => m.ComplaintCodeQuery)
      },
      {
        path: 'complaintcodelist',
        loadComponent: () => import('./complaintCodeList/complaintCodeList.component').then(m => m.ComplaintCodeList)
      },
      {
        path: 'complaintcodeformview',
        loadComponent: () => import('./complaintCodeFormView/complaintCodeFormView.component').then(m => m.ComplaintCodeFormView)
      }
    ]
  }
];
