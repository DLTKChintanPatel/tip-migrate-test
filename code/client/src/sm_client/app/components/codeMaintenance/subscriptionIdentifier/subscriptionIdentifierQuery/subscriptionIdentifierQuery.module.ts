import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { subscriptionIdentifierQueryState } from './subscriptionIdentifierQuery.state';
import { SubscriptionIdentifierQuery } from './subscriptionIdentifierQuery.component';
import { DxCheckBoxModule } from "devextreme-angular";
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

import { CommonModule } from "@angular/common";

@NgModule({
  imports: [
    DxCheckBoxModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
        CommonModule,
    UIRouterModule.forChild({
      states: [
        subscriptionIdentifierQueryState
      ]
    })
    ],
  declarations: [SubscriptionIdentifierQuery]
})
class SubscriptionIdentifierQueryModule { }
 
export { SubscriptionIdentifierQueryModule };