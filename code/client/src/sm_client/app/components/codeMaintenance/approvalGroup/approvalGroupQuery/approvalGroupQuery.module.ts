import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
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
		TipTrimSpaceModule,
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
    
})
class ApprovalGroupQueryModule {};

export { ApprovalGroupQueryModule };