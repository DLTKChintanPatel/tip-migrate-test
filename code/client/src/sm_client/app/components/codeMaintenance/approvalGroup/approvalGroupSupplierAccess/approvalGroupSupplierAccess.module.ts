import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

import { ApprovalGroupSupplierAccessComponent } from "./approvalGroupSupplierAccess.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { approvalGroupSupplierAccessState } from ...;



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        SupplierFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ ApprovalGroupSupplierAccessComponent ],
    
})
class ApprovalGroupSupplierAccessModule {};

export { ApprovalGroupSupplierAccessModule };