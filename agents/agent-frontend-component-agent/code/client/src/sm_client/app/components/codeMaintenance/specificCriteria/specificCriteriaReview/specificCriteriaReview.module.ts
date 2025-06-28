import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { specificCriteriaReviewState } from './specificCriteriaReview.state';
import { SpecificCriteriaReview } from './specificCriteriaReview.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    CommonModule,
    DxHtmlEditorModule,
    UIRouterModule.forChild({
      states: [
        specificCriteriaReviewState
      ]
    }),
  ],
  declarations: [SpecificCriteriaReview]
})
class SpecificCriteriaReviewModule { }

export { SpecificCriteriaReviewModule };
