import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";

import { ApprovalGroupSupplierAccessComponent } from "./approvalGroupSupplierAccess.component";
import { approvalGroupSupplierAccessState } from "./approvalGroupSupplierAccess.state";



@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        GridModule,
        SupplierFindFormModule,
        UIRouterModule.forChild({
            states: [
                approvalGroupSupplierAccessState
            ]
          }),
    ],
    declarations: [ ApprovalGroupSupplierAccessComponent ],
    entryComponents: []
})
class ApprovalGroupSupplierAccessModule {};

export { ApprovalGroupSupplierAccessModule };