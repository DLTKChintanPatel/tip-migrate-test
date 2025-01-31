import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { ipTypeParamsDefaultState } from './ipTypeParamsDefault.state';
import { IpTypeParamsDefault } from './ipTypeParamsDefault.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsDefaultState
      ]
    }),
  ],
  declarations: [IpTypeParamsDefault]
})
class IpTypeParamsDefaultModule { }

export { IpTypeParamsDefaultModule };
