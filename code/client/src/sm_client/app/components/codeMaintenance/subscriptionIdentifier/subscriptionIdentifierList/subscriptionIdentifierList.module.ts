import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { subscriptionIdentifierListState } from './subscriptionIdentifierList.state';
import { SubscriptionIdentifierList } from './subscriptionIdentifierList.component';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
 
@NgModule({
  imports: [
    GridModule,
    UIRouterModule.forChild({
      states: [
        subscriptionIdentifierListState
      ]
    }),
  ],
  declarations: [SubscriptionIdentifierList]
})
class SubscriptionIdentifierListModule { }
 
export { SubscriptionIdentifierListModule };