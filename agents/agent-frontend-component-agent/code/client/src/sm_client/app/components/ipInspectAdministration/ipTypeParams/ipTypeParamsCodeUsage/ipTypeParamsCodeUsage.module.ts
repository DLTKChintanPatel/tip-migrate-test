import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { ipTypeParamsCodeUsageState } from './ipTypeParamsCodeUsage.state';
import { IpTypeParamsCodeUsage } from './iptypeParamsCodeUsage.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsCodeUsageState
      ]
    }),
  ],
  declarations: [IpTypeParamsCodeUsage]
})
class IpTypeParamsCodeUsageModule { }

export { IpTypeParamsCodeUsageModule };
