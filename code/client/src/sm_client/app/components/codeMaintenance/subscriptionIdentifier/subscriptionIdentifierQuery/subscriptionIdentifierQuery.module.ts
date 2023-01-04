import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { subscriptionIdentifierQueryState } from './subscriptionIdentifierQuery.state';
import { SubscriptionIdentifierQuery } from './subscriptionIdentifierQuery.component';
import { DxCheckBoxModule } from "devextreme-angular";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    DxCheckBoxModule,
    FormsModule,
    TipAttributeDirectivesModule,
    BrowserModule,
    CommonModule,
    UIRouterModule.forChild({
      states: [
        subscriptionIdentifierQueryState
      ]
    }),
  ],
  declarations: [SubscriptionIdentifierQuery]
})
class SubscriptionIdentifierQueryModule { }
 
export { SubscriptionIdentifierQueryModule };