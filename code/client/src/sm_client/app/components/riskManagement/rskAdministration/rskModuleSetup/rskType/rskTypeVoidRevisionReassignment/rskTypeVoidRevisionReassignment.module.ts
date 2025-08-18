import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { RskTypeVoidRevisionReassignmentComponent } from "./rskTypeVoidRevisionReassignment.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { rskTypeVoidRevisionReassignmentsState } from ...;

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ RskTypeVoidRevisionReassignmentComponent ],
})
class RskTypeVoidRevisionReassignmentModule { }

export { RskTypeVoidRevisionReassignmentModule };
