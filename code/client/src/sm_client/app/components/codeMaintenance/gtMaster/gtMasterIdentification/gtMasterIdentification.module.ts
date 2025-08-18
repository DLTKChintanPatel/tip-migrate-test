import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { gtMasterIdentificationState } from ...;
import { GtMasterIdentificationComponent } from "./gtMasterIdentification.component";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipAdminUiDrawerModule } from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { ManufacturerFindFormModule } from "../../../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.module";
import { ContractFindFormModule } from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { DepartmentFindFormModule } from "../../../common/findFormAngular/departmentFindForm/departmentFindForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { SkillLevelFindFormModule } from "../../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.module";
import { LoginIdFindFormModule } from "../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { PoNumberFindFormModule } from "../../../common/findFormAngular/poNumberFindForm/poNumberFindForm.module";
import { WarehouseFindFormModule } from "../../../common/findFormAngular/warehouseFindForm/warehouseFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipInfoDrilldownModule,
        TipZoomMemoFormModule,
        TipAdminUiDrawerModule,
        TipUiSortableModule,
        TipQaUiModule,
        PartNumberFindFormModule,
        ManufacturerFindFormModule,
        ContractFindFormModule,
        CustomerFindFormModule,
        DepartmentFindFormModule,
        LocationFindFormModule,
        SkillLevelFindFormModule,
        LoginIdFindFormModule,
        DataSegmentFindFormModule,
        PoNumberFindFormModule,
        WarehouseFindFormModule
    ],
    declarations: [GtMasterIdentificationComponent],
})
class GtMasterIdentificationModule {};
export { GtMasterIdentificationModule };