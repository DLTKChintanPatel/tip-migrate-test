import { CommonModule } from "@angular/common"
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms"
// MIGRATION: UI-Router disabled during Angular Router migration
// 
import { GtMasterToolStatusComponent } from "./gtMasterToolStatus.component"
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module"
import { AssetLimitationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetLimitationFindForm/assetLimitationFindForm.module"
import { DepartmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.module"
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
import { gtMasterToolStatusRoute } from "./gtMasterToolStatus.state"
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module"
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module"
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module"
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module"
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module"
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module"
import { AssetCriticalityFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/assetCriticalityFindForm/assetCriticalityFindForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately,
        LocationFindFormModule,
        AssetLimitationFindFormModule,
        AssetCriticalityFindFormModule,
        DepartmentFindFormModule,
        DataSegmentFindFormModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiModule,
        GtMasterToolStatusComponent
    ],
})

class GtMasterToolStatusModule {};
export { GtMasterToolStatusModule };