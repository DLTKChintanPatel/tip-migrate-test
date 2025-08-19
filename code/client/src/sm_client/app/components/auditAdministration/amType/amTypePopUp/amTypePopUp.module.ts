import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { amTypePopUpState } from ...;
import { AmTypePopUpComponent } from "./amTypePopUp.component";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { TipPopupModule } from '../../../tipBasicComponents/tip-popup/tip-popup.module';

@NgModule({
    imports: [
        CommonModule,
        TipAttributeDirectivesModule,
        FormsModule,
        TipPopupModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [AmTypePopUpComponent],
})
class AmTypePopUpModule {};
