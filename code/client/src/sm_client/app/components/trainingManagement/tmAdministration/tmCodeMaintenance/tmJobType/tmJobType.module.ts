import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { TmJobTypeListModule } from './tmJobTypeList/tmJobTypeList.module';
import { TmJobTypeFormViewModule } from './tmJobTypeFormView/tmJobTypeFormView.module';
import { TmJobType }  from './tmJobType.component';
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
    loadComponent: () => import('./tmJobTypeQueryModule').then(m => m.TmJobTypeListModule)
  }
]),
        TmJobTypeQueryModule,
        TmJobTypeListModule,
        TmJobTypeFormViewModule,
        TmJobType
    ],
})
export class TmJobTypeModule { }
