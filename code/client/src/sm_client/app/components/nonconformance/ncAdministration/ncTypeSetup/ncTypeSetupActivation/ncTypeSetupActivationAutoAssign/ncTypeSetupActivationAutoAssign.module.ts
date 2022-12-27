import { NgModule } from "@angular/core";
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
  entryComponents: []
})
class NcTypeSetupActivationAutoAssignModule { }

export { NcTypeSetupActivationAutoAssignModule };
