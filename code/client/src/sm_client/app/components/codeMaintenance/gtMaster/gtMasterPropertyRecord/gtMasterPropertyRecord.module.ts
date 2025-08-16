import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAdminUiDrawerModule } from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { gtMasterPropertyRecordState } from "./gtMasterPropertyRecord.state";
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
        UIRouterModule.forChild({
            states: [gtMasterPropertyRecordState]
        }),
        TipAdminUiDrawerModule,
        TipUiSortableModule,
    DragDropModule,
        TipQaUiModule,
        ContractFindFormModule,
        CustomerFindFormModule,
        DepartmentFindFormModule,
        DataSegmentFindFormModule,
        TipZoomMemoFormModule,
    ],
    declarations: [GtMasterPropertyRecordComponent],
})
class GtMasterPropertyRecordModule {};
export { GtMasterPropertyRecordModule };