import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DmTypeVoidRevReassign } from "./dmTypeVoidRevReassign.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { dmTypeVoidRevReassignState } from ...;
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ DmTypeVoidRevReassign ],
  })
  class DmTypeVoidRevReassignModule { }
  
  export { DmTypeVoidRevReassignModule };