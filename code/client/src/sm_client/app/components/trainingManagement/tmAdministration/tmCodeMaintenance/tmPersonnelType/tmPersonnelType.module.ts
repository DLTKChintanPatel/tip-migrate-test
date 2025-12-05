import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import { TmPersonnelTypeState} from [state file];
import { TmPersonnelTypeQueryModule } from "./tmPersonnelTypeQuery/tmPersonnelTypeQuery.module";
import { TmPersonnelType } from "./tmPersonnelType.component";
// import { TmPersonnelTypeListModule } from "./tmPersonnelTypeList/tmPersonnelTypeList.module"; // Module file missing

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
        // TmPersonnelTypeListModule, // Module file missing
        TmPersonnelTypeQueryModule,
        TmPersonnelType
    ],
})
export class TmPersonnelTypeModule { }