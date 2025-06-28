import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupActivationGeneral }  from './ncTypeSetupActivationGeneral.component';
import { ncTypeSetupActivationGeneralState } from './ncTypeSetupActivationGeneral.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupActivationGeneralState
      ]
    }),
  ],
  declarations: [ NcTypeSetupActivationGeneral ],
  
})
class NcTypeSetupActivationGeneralModule { }

export { NcTypeSetupActivationGeneralModule };
