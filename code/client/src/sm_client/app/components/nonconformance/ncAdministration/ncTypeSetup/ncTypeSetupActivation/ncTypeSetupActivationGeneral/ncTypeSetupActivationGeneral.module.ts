import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupActivationGeneral }  from './ncTypeSetupActivationGeneral.component';
import { ncTypeSetupActivationGeneralState } from './ncTypeSetupActivationGeneral.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupActivationGeneralState
      ]
    }),
  ],
  declarations: [ NcTypeSetupActivationGeneral ],
  entryComponents: []
})
class NcTypeSetupActivationGeneralModule { }

export { NcTypeSetupActivationGeneralModule };
