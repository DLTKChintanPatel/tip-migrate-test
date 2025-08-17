import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from '../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { Popup5WhyModule } from '../../../../5WhyPopup/5WhyPopup.module';
import { NcTypeSetupPopup }  from './ncTypeSetupPopup.component';
import { ncTypeSetupPopupState } from '././ncTypeSetupPopup.state';
import { TipAttributeDirectivesModule } from '../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipPopupModule } from '../../../../tipBasicComponents/tip-popup/tip-popup.module';
import { GridModule } from '../../../../tipBasicComponents/grid/grid.module';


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
