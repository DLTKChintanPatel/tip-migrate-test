import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { ApprovalGroupComponent } from "./approvalGroup.component";
import { approvalGroupState } from "./approvalGroup.state";
import { ApprovalGroupFormViewModule } from "./approvalGroupFromView/approvalGroupFormView.module";
import { ApprovalGroupListModule } from "./approvalGroupList/approvalGroupList.module";
import { ApprovalGroupQueryModule } from "./approvalGroupQuery/approvalGroupQuery.module";
import { ApprovalGroupSupplierAccessModule } from "./approvalGroupSupplierAccess/approvalGroupSupplierAccess.module";




@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        ApprovalGroupFormViewModule,
        ApprovalGroupListModule,
        ApprovalGroupQueryModule,
        ApprovalGroupSupplierAccessModule,
        UIRouterModule.forChild({
            states: [
              approvalGroupState
            ]
          }),
    ],
    declarations: [ ApprovalGroupComponent ],
    entryComponents: []
})
class ApprovalGroupModule {};

export { ApprovalGroupModule };