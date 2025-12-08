import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { SubscriptionIdentifier } from "./subscriptionIdentifier.component";
import { SubscriptionidentifierqueryModule } from "./subscriptionIdentifierQuery/subscriptionIdentifierQuery.module";
import { SubscriptionidentifierlistModule } from "./subscriptionIdentifierList/subscriptionIdentifierList.module";
import { SubscriptionIdentifierFormViewModule } from './subscriptionIdentifierFormView/subscriptionIdentifierFormView.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        SubscriptionidentifierqueryModule,
        SubscriptionidentifierlistModule,
        SubscriptionIdentifierFormViewModule,
        SubscriptionIdentifier
    ],
})
class SubscriptionIdentifierModule { }
 
export { SubscriptionIdentifierModule };