import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { RskTypeVoidRevisionReassignmentComponent } from "./rskTypeVoidRevisionReassignment.component";
import { rskTypeVoidRevisionReassignmentsState } from "./rskTypeVoidRevisionReassignment.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [ rskTypeVoidRevisionReassignmentsState ],
    }),
  ],
  declarations: [ RskTypeVoidRevisionReassignmentComponent ],
})
class RskTypeVoidRevisionReassignmentModule { }

export { RskTypeVoidRevisionReassignmentModule };
