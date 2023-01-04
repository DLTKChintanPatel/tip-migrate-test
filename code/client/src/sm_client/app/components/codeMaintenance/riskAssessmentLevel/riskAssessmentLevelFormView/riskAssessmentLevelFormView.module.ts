import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { riskAssessmentLevelFormViewState } from './riskAssessmentLevelFormView.state';
import { RiskAssessmentLevelFormView } from './riskAssessmentLevelFormView.component';
import { FormsModule } from "@angular/forms";
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from "@angular/common";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    FormsModule,
    BrowserModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        riskAssessmentLevelFormViewState
      ]
    }),
  ],
  declarations: [RiskAssessmentLevelFormView]
})
class RiskAssessmentLevelFormViewModule { }
 
export { RiskAssessmentLevelFormViewModule };