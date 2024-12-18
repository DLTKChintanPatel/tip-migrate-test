import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { Popup5WhyModule } from "src/sm_client/app/components/5WhyPopup/5WhyPopup.module";
import { NcTypeSetupPopup }  from './ncTypeSetupPopup.component';
import { ncTypeSetupPopupState } from '././ncTypeSetupPopup.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipPopupModule } from "src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    Popup5WhyModule,
    TipPopupModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupPopupState
      ]
    }),
  ],
  declarations: [ NcTypeSetupPopup ],
  entryComponents: []
})
class NcTypeSetupPopupModule { }

export { NcTypeSetupPopupModule };
