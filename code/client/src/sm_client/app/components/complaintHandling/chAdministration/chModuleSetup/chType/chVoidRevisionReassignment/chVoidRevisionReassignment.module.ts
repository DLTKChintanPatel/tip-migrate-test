import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxCheckBoxModule } from "devextreme-angular";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./chVoidRevisionReassignment.component').then(m => m.Component)
  }
]),
        ChVoidRevisionReassignmentComponent
    ],
})
export class ChVoidRevisionReassignmentModule {  }