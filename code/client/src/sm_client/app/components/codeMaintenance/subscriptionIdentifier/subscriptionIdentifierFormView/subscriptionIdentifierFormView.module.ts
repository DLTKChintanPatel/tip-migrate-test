import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { subscriptionIdentifierFormViewState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [SubscriptionIdentifierFormView]
})
class SubscriptionIdentifierFormViewModule { }
 
export { SubscriptionIdentifierFormViewModule };