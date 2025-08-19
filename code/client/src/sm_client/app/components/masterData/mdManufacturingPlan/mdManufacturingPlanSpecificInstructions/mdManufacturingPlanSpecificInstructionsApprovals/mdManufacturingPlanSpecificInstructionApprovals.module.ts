import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdManufacturingPlanSpecificInstructionsApprovalsState } from ...;


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ]
})
class MdManufacturingPlanSpecificInstructionsApprovalsModule { }

export { MdManufacturingPlanSpecificInstructionsApprovalsModule };