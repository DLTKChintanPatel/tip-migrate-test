import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupPopup }  from './ncTypeSetupPopup.component';
import { ncTypeSetupPopupState } from '././ncTypeSetupPopup.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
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
