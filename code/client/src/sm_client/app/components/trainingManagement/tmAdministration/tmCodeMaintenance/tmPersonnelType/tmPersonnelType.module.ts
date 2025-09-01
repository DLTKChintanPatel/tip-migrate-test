import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import { TmPersonnelTypeState} from [state file];
import { TmPersonnelTypeFormViewModule } from "./tmPersonnelTypeFormView/tmPersonnelType.module";
import { TmPersonnelTypeQueryModule } from "./tmPersonnelTypeQuery/tmPersonnelTypeQuery.module";
// import { TmPersonnelTypeListModule } from "./tmPersonnelTypeList/tmPersonnelTypeList.module"; // Module file missing

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./tmPersonnelType').then(m => m.TmPersonnelTypeFormViewModule)
  }
]),
        TmPersonnelTypeFormViewModule,
        // TmPersonnelTypeListModule, // Module file missing
        TmPersonnelTypeQueryModule,
        TmPersonnelType
    ],
})
export class TmPersonnelTypeModule { }