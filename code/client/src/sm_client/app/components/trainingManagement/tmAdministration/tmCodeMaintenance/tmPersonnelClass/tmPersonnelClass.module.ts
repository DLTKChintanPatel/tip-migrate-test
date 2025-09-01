import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { TmPersonnelClassListModule } from './tmPersonnelClassList/tmPersonnelClassList.module';
import { TmPersonnelClassFormViewModule } from './tmPersonnelClassFormView/tmPersonnelClassFormView.module';
import { TmPersonnelClassComponent }  from './tmPersonnelClass.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./tmPersonnelClassQueryModule').then(m => m.TmPersonnelClassListModule)
  }
]),
        TmPersonnelClassQueryModule,
        TmPersonnelClassListModule,
        TmPersonnelClassFormViewModule,
        TmPersonnelClassComponent
    ],
})
export class TmPersonnelClassModule { }
