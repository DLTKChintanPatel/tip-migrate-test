import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { riSpecificCriteriaReviewState } from ...;
import { RiSpecificCriteriaReview } from './riSpecificCriteriaReview.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [RiSpecificCriteriaReview]
})
class RiSpecificCriteriaReviewModule { }

export { RiSpecificCriteriaReviewModule };
