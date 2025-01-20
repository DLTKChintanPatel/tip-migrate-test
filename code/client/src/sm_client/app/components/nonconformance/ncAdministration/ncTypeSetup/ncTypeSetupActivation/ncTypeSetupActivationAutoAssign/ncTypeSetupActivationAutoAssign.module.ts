import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupActivationAutoAssign }  from './ncTypeSetupActivationAutoAssign.component';
import { ncTypeSetupActivationAutoAssignState } from './ncTypeSetupActivationAutoAssign.state';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    LoginIdFindFormModule,
    ReassigneeFindFormModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupActivationAutoAssignState
      ]
    }),
  ],
  declarations: [ NcTypeSetupActivationAutoAssign ],
  
})
class NcTypeSetupActivationAutoAssignModule { }

export { NcTypeSetupActivationAutoAssignModule };
