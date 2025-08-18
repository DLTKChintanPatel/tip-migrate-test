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
      // Core application routes (Phase 2C - Basic routing structure)
      {
        path: 'dashboard',
        loadChildren: () => import('../components/dashboard/dashboard.module').then(m => m.DashboardModule)
      },
      
      // Transfer and Shop Floor Execution
      {
        path: 'transfer',
        loadChildren: () => import('../components/transfer/transfer.module').then(m => m.TransferModule)
      },
      
      // Work Order Status
      {
        path: 'work-order-status',
        redirectTo: 'transfer',  // Temporary redirect during migration
        pathMatch: 'full'
      },
      
      // Default route redirect
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      
      // Future module routes will be added here as migration progresses
      // For now, unmigrated routes will fallback to dashboard
      {
        path: '**',
        redirectTo: 'dashboard'
      }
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