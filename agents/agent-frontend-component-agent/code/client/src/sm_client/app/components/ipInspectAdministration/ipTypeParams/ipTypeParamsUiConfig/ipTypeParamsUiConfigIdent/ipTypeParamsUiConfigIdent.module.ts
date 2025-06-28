import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { ipTypeParamsUiConfigIdentState } from './ipTypeParamsUiConfigIdent.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ipTypeParamsUiConfigIdentState
      ]
    }),
  ],
})
class IpTypeParamsUiConfigIdentModule { }

export { IpTypeParamsUiConfigIdentModule };
