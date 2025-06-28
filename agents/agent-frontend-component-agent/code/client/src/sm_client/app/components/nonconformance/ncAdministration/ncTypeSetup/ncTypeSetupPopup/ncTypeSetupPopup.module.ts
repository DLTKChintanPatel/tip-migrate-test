import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { Popup5WhyModule } from "src/sm_client/app/components/5WhyPopup/5WhyPopup.module";
import { NcTypeSetupPopup }  from './ncTypeSetupPopup.component';
import { ncTypeSetupPopupState } from '././ncTypeSetupPopup.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipPopupModule } from "src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    Popup5WhyModule,
    TipPopupModule,
    GridModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupPopupState
      ]
    }),
  ],
  declarations: [ NcTypeSetupPopup ],
  
})
class NcTypeSetupPopupModule { }

export { NcTypeSetupPopupModule };
