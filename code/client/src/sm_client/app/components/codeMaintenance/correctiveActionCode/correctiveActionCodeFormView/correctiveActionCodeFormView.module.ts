import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { correctiveActionCodeFormViewState } from './correctiveActionCodeFormView.state';
import { CorrectiveActionCodeFormView } from './correctiveActionCodeFormView.component';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    FormsModule,
    BrowserModule,
    CommonModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        correctiveActionCodeFormViewState
      ]
    }),
  ],
  declarations: [CorrectiveActionCodeFormView]
})
class CorrectiveActionCodeFormViewModule { }
 
export { CorrectiveActionCodeFormViewModule };