import { CommonModule } from "@angular/common"
import { NgModule } from "@angular/core"
import { FormsModule } from "@angular/forms"
// MIGRATION: UI-Router disabled during Angular Router migration
// import { } from "@uirouter/angular";
import { GtMasterToolStatusComponent } from "./gtMasterToolStatus.component"
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module"
import { AssetLimitationFindFormModule } from "../../../common/findFormAngular/assetLimitationFindForm/assetLimitationFindForm.module"
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module"
// MIGRATION: UI-Router state disabled during Angular Router migration
// import { gtMasterToolStatusState } from "./gtMasterToolStatus.state"
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module"
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module"
import { TipAdminUiDrawerModule } from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module"
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module"
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module"
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module"
import { AssetCriticalityFindFormModule } from "../../../common/findFormAngular/assetCriticalityFindForm/assetCriticalityFindForm.module"

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LocationFindFormModule,
        AssetLimitationFindFormModule,
        AssetCriticalityFindFormModule,
        DepartmentFindFormModule,
        DataSegmentFindFormModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiModule
    ],
    declarations: [GtMasterToolStatusComponent]
})

class GtMasterToolStatusModule {};
export { GtMasterToolStatusModule };