import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
//, MIGRATION: State import disabled
import { FormsModule } from '@angular/forms';
import { TmSetupValidation } from './tmSetupValidation.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
   path: '',
    component: TmSetupValidation
  }
]),
    ],
})

export class TmSetupValidationModule {};