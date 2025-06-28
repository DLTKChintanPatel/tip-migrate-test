import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DmTypeVoidRevReassign } from "./dmTypeVoidRevReassign.component";
import { dmTypeVoidRevReassignState } from "./dmTypeVoidRevReassign.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            dmTypeVoidRevReassignState
        ]
      })
    ],
    declarations: [ DmTypeVoidRevReassign ],
  })
  class DmTypeVoidRevReassignModule { }
  
  export { DmTypeVoidRevReassignModule };