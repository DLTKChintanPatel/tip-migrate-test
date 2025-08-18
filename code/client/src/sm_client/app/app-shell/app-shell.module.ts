import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AppShellComponent } from './app-shell.component';

/**
 * App Shell Module - Replaces main UI-Router app state
 * This will house the main application layout and navigation
 * 
 * Migration Status: Phase 1 - Foundation
 */
const routes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    children: [
      // Child routes will be added here as modules are migrated
      // Example structure for future migration:
      // {
      //   path: 'code-maintenance',
      //   loadChildren: () => import('../components/codeMaintenance/codeMaintenance.module').then(m => m.CodeMaintenanceModule)
      // }
    ]
  }
];

@NgModule({
  declarations: [
    AppShellComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class AppShellModule { }