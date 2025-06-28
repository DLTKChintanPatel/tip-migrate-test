import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { ipTypeParamsIntegrationState } from './ipTypeParamsIntegration.state';
import { IpTypeParamsIntegration } from './iptypeParamsIntegration.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsIntegrationState
      ]
    }),
  ],
  declarations: [IpTypeParamsIntegration]
})
class IpTypeParamsIntegrationModule { }

export { IpTypeParamsIntegrationModule };
