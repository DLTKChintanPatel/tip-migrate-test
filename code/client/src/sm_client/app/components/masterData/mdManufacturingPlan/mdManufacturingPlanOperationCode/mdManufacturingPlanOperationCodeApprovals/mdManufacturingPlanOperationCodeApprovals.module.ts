// // LINT_TAG 79309CFFFE5E83DED2A843AF997931EB7D078C1AD4728DCEE12BE61D910A440D

import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdManufacturingPlanOperationCodeApprovalsState } from ...;

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
  
})
class MdManufacturingPlanOperationCodeApprovalsModule { }

export { MdManufacturingPlanOperationCodeApprovalsModule };
