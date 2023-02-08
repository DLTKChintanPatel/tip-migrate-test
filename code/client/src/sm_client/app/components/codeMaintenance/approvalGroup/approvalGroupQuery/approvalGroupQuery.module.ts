import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxCheckBoxModule } from "devextreme-angular";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { ApprovalGroupQueryComponent } from "./approvalGroupQuery.component";
import { approvalGroupQueryState } from "./approvalGroupQuery.state";

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        SupplierFindFormModule,
        DxCheckBoxModule,
        UIRouterModule.forChild({
            states: [
              approvalGroupQueryState
            ]
          }),
    ],
    declarations: [ ApprovalGroupQueryComponent ],
    entryComponents: []
})
class ApprovalGroupQueryModule {};

export { ApprovalGroupQueryModule };