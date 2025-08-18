import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { subscriptionIdentifierState } from ...;
import { SubscriptionIdentifier } from "./subscriptionIdentifier.component";
import { SubscriptionIdentifierQueryModule } from "./subscriptionIdentifierQuery/subscriptionIdentifierQuery.module";
import { SubscriptionIdentifierListModule } from "./subscriptionIdentifierList/subscriptionIdentifierList.module";
import { SubscriptionIdentifierFormViewModule } from "./subscriptionIdentifierFormView/subscriptionIdentifierFormView.module";

@NgModule({
  imports: [
      CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule      SubscriptionIdentifierQueryModule,
      SubscriptionIdentifierListModule,
      SubscriptionIdentifierFormViewModule
    ],
  declarations: [ SubscriptionIdentifier ],
  
})
class SubscriptionIdentifierModule { }
 
export { SubscriptionIdentifierModule };