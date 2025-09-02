import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./caTypeVoidRevisionReassignment').then(m => m.Component)
  }
]),
        CaTypeVoidRevisionReassignment
    ],
})
export class CaTypeVoidRevisionReassignmentModule { }
