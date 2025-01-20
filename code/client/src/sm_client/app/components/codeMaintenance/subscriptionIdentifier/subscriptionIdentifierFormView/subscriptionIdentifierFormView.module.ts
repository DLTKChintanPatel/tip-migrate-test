import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { subscriptionIdentifierFormViewState } from './subscriptionIdentifierFormView.state';
import { SubscriptionIdentifierFormView } from './subscriptionIdentifierFormView.component';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from "@angular/common";
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    CommonModule,
    TipAttributeDirectivesModule,
    DxCheckBoxModule,
    UIRouterModule.forChild({
      states: [
        subscriptionIdentifierFormViewState
      ]
    }),
  ],
  declarations: [SubscriptionIdentifierFormView]
})
class SubscriptionIdentifierFormViewModule { }
 
export { SubscriptionIdentifierFormViewModule };