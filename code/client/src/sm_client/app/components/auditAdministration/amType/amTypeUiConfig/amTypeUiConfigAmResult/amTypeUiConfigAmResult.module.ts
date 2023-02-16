import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { amTypeUiConfigAmResultState } from "./amTypeUiConfigAmResult.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        amTypeUiConfigAmResultState
      ]
    }),
  ],
})
class AmTypeUiConfigAmResultModule { }

export { AmTypeUiConfigAmResultModule };
