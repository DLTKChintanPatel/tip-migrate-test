import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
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
  }
]),
    ],
})
export class VoidrevisionreassignmentModule {}