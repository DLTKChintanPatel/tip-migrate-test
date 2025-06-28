import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ipTypeParamsUiConfigCreateState } from './ipTypeParamsUiConfigCreate.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsUiConfigCreateState
      ]
    }),
  ],
})
class IpTypeParamsUiConfigCreateModule { }

export { IpTypeParamsUiConfigCreateModule };
