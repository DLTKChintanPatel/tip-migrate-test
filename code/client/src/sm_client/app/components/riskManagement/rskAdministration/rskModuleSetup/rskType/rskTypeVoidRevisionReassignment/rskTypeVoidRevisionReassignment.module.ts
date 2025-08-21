import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RskTypeVoidRevisionReassignmentComponent } from "./rskTypeVoidRevisionReassignment.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RskTypeVoidRevisionReassignmentComponent
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class RskTypeVoidRevisionReassignmentModule { }

export { RskTypeVoidRevisionReassignmentModule };
