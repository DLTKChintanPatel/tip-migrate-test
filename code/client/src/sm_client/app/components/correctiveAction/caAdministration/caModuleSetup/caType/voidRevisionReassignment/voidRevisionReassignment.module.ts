import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { CaTypeVoidRevisionReassignment } from "./voidRevisionReassignment.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ CaTypeVoidRevisionReassignment ],
  
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class CaTypeVoidRevisionReassignmentModule { }

export { CaTypeVoidRevisionReassignmentModule };
