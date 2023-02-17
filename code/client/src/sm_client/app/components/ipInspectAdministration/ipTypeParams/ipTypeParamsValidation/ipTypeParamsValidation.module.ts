import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { ipTypeParamsValidationState } from './ipTypeParamsValidation.state';
import { IpTypeParamsValidation } from './iptypeParamsValidation.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsValidationState
      ]
    }),
  ],
  declarations: [IpTypeParamsValidation]
})
class IpTypeParamsValidationModule { }

export { IpTypeParamsValidationModule };
