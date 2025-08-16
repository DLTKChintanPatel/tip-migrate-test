import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CmTypeVoidRevisionReassignComponent } from "./cmTypeVoidRevisionReassign.component";
import { cmTypeVoidRevisionReassignsState } from "./cmTypeVoidRevisionReassign.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [ cmTypeVoidRevisionReassignsState ],
    }),
  ],
  declarations: [ CmTypeVoidRevisionReassignComponent ],
})
class CmTypeVoidRevisionReassignModule { }

export { CmTypeVoidRevisionReassignModule };
