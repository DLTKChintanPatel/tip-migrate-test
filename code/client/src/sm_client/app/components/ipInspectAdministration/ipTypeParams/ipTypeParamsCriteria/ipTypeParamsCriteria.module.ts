import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { ipTypeParamsCriteriaState } from './ipTypeParamsCriteria.state';
import { IpTypeParamsCriteria } from './iptypeParamsCriteria.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsCriteriaState
      ]
    }),
  ],
  declarations: [IpTypeParamsCriteria]
})
class IpTypeParamsCriteriaModule { }

export { IpTypeParamsCriteriaModule };
