import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { ipTypeParamsActivationState } from './ipTypeParamsActivation.state';
import { IpTypeParamsActivation } from './iptypeParamsActivation.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    LoginIdFindFormModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsActivationState
      ]
    }),
  ],
  declarations: [IpTypeParamsActivation]
})
class IpTypeParamsActivationModule { }

export { IpTypeParamsActivationModule };
