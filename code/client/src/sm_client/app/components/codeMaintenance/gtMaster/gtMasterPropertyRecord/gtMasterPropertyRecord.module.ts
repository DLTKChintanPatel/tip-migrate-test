import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAdminUiDrawerModule } from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { gtMasterPropertyRecordState } from ...;
import { GtMasterPropertyRecordComponent } from "./gtMasterPropertyRecord.component";
import { ContractFindFormModule } from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiModule,
        ContractFindFormModule,
        CustomerFindFormModule,
        DepartmentFindFormModule,
        DataSegmentFindFormModule,
        TipZoomMemoFormModule
    ],
    declarations: [GtMasterPropertyRecordComponent],
})
class GtMasterPropertyRecordModule {};
export { GtMasterPropertyRecordModule };