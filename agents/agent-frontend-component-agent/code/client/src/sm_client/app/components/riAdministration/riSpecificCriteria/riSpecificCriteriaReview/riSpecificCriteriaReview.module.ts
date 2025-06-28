import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riSpecificCriteriaReviewState } from './riSpecificCriteriaReview.state';
import { RiSpecificCriteriaReview } from './riSpecificCriteriaReview.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riSpecificCriteriaReviewState
      ]
    }),
  ],
  declarations: [RiSpecificCriteriaReview]
})
class RiSpecificCriteriaReviewModule { }

export { RiSpecificCriteriaReviewModule };
