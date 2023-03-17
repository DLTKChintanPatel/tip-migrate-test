import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { rskTypeUiConfigRskClosureState } from "./uiConfigRskClosure.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [ rskTypeUiConfigRskClosureState ],
    }),
  ],
})
export class RskTypeUiConfigRskClosureModule {}
