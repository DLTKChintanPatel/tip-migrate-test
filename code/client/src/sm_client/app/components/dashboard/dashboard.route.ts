// MIGRATION: Converted from UI-Router to Angular Router
// Note: dashboard, chartWizard, and dataManager are independent routes (not parent-child)
import { Routes } from '@angular/router';

export const dashboardRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./dashboard.component').then(m => m.DashboardComponent)
  }
];

export const chartWizardRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./chartWizard/chartWizard.component').then(m => m.ChartWizardComponent)
  }
];

export const dataManagerRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./dataManager/dataManager.component').then(m => m.DataManagerComponent)
  }
];
