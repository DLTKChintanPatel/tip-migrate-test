import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ChTypePopup }  from './chTypePopup.component';
import { chTypePopupState } from '././chTypePopup.state';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { Popup5WhyModule } from "../../../../../5WhyPopup/5WhyPopup.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    Popup5WhyModule,
    UIRouterModule.forChild({
      states: [
        chTypePopupState
      ]
    }),
  ],
  declarations: [ ChTypePopup ],
  
})
class ChTypePopupModule { }

export { ChTypePopupModule };
