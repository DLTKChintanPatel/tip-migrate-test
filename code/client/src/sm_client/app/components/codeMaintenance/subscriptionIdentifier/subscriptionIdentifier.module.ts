import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { subscriptionIdentifierState } from "./subscriptionIdentifier.state";
import { SubscriptionIdentifier } from "./subscriptionIdentifier.component";
import { SubscriptionIdentifierQueryModule } from "./subscriptionIdentifierQuery/subscriptionIdentifierQuery.module";
import { SubscriptionIdentifierListModule } from "./subscriptionIdentifierList/subscriptionIdentifierList.module";
import { SubscriptionIdentifierFormViewModule } from "./subscriptionIdentifierFormView/subscriptionIdentifierFormView.module";

@NgModule({
  imports: [
      CommonModule,
       UIRouterModule.forChild({
          states: [
            subscriptionIdentifierState
          ]
      }),
      SubscriptionIdentifierQueryModule,
      SubscriptionIdentifierListModule,
      SubscriptionIdentifierFormViewModule,
  ],
  declarations: [ SubscriptionIdentifier ],
  entryComponents: [],
})
class SubscriptionIdentifierModule { }
 
export { SubscriptionIdentifierModule };