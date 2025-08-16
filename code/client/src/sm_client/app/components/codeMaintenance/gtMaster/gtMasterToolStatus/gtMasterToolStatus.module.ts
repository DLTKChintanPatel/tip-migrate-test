import { CommonModule } from "@angular/common"
import { NgModule } from "@angular/core"
import { FormsModule } from "@angular/forms"
import { UIRouterModule } from "@uirouter/angular"
import { GtMasterToolStatusComponent } from "./gtMasterToolStatus.component"
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module"
import { AssetLimitationFindFormModule } from "../../../common/findFormAngular/assetLimitationFindForm/assetLimitationFindForm.module"
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module"
import { gtMasterToolStatusState } from "./gtMasterToolStatus.state"
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module"
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module"
import { TipAdminUiDrawerModule } from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module"
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module"
import { DragDropModule } from '@angular/cdk/drag-drop';
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module"
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module"
import { AssetCriticalityFindFormModule } from "../../../common/findFormAngular/assetCriticalityFindForm/assetCriticalityFindForm.module"

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [gtMasterToolStatusState]
        }),
        LocationFindFormModule,
        AssetLimitationFindFormModule,
        AssetCriticalityFindFormModule,
        DepartmentFindFormModule,
        DataSegmentFindFormModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
    DragDropModule,
        TipQaUiModule,
    ],
    declarations: [GtMasterToolStatusComponent]
})

class GtMasterToolStatusModule {};
export { GtMasterToolStatusModule };