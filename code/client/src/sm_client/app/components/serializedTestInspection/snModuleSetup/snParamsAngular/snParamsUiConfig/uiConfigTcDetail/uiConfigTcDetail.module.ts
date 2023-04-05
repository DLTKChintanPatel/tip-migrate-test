import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { uiConfigTcDetailState } from './uiConfigTcDetail.state';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        uiConfigTcDetailState
      ]
    }),
  ],
})
class UiConfigTcDetailModule { }

export { UiConfigTcDetailModule };
