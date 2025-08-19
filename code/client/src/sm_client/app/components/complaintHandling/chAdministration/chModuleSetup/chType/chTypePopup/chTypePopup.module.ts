import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ChTypePopup }  from './chTypePopup.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { chTypePopupState } from ...;
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { Popup5WhyModule } from "src/sm_client/app/components/5WhyPopup/5WhyPopup.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    Popup5WhyModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ ChTypePopup ],
  
})
class ChTypePopupModule { }

export { ChTypePopupModule };
