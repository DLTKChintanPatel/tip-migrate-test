import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

import { ipTypeParamsDefaultState } from './ipTypeParamsDefault.state';
import { IpTypeParamsDefault } from './ipTypeParamsDefault.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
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
