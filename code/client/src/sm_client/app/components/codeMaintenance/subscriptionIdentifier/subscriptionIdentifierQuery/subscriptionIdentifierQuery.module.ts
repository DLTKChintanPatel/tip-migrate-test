import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { subscriptionIdentifierQueryState } from ...;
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
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    BrowserModule,
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [SubscriptionIdentifierQuery]
})
class SubscriptionIdentifierQueryModule { }
 
export { SubscriptionIdentifierQueryModule };