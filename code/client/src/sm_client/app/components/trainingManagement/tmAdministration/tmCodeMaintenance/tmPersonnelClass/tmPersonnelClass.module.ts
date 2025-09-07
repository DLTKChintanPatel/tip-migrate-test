import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TmPersonnelClassFormViewModule } from './tmPersonnelClassFormView/tmPersonnelClassFormView.module';
import { TmPersonnelClassQueryModule } from "./tmPersonnelClassQuery/tmPersonnelClassQuery.module";// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./tmPersonnelClass.component').then(c => c.TmPersonnelClassComponent)
  }
]),
        TmPersonnelClassQueryModule,
        TmPersonnelClassFormViewModule
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
})
export class TmPersonnelClassModule { }
