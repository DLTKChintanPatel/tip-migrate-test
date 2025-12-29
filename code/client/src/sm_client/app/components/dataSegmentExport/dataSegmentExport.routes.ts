import { Routes } from '@angular/router';

export const DataSegmentExportRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./dataSegmentExport.component').then(m => m.DataSegmentExportComponent),
    children: [
      {
        path: '',
        redirectTo: 'datasegmentexportlist',
        pathMatch: 'full'
      },
      {
        path: 'datasegmentexportlist',
        loadComponent: () => import('./dataSegmentExportList/dataSegmentExportList.component').then(m => m.DataSegmentExportListComponent)
      }
    ]
  }
];
