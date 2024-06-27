import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { cmTypeUiConfigCmClosureState } from "./uiConfigCmClosure.state";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        cmTypeUiConfigCmClosureState
      ]
    }),
  ],
  
})
class CmTypeUiConfigCmClosureModule { }

export { CmTypeUiConfigCmClosureModule };
