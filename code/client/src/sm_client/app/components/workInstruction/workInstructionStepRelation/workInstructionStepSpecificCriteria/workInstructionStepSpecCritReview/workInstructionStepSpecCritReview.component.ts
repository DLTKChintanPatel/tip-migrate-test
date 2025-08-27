import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { RouterModule } from "@angular/router";
// MIGRATION: State import disabled - converted to Angular Router
// import { WorkInstructionStepSpecCritReviewState } from './workInstructionStepSpecCritReview.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
  
})
class WorkInstructionStepSpecCritReviewModule { }

export { WorkInstructionStepSpecCritReviewModule };// Missing CommonModule export
