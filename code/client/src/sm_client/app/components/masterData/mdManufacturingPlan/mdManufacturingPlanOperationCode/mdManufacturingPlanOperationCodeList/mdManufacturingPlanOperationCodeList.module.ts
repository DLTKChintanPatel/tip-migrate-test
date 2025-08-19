
// // LINT_TAG E603BAAAA160F6E02EC6A59D609702721BAEA5C71BE939FE3D3131FE38A459BE
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdManufacturingPlanOperationCodeListState } from ...;

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
  
})
class MdManufacturingPlanOperationCodeListModule { }

export { MdManufacturingPlanOperationCodeListModule };


