import { NgModule  } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GtMasterCalibrationComponent } from "./gtMasterCalibration.component";
import { DevExtremeModule, DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipAdminUiDrawerModule } from "../../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { DataSegmentFindFormModule } from "../../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipValidationTypeInfoModule } from "../../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { ProcedureCodeFindFormModule } from "../../../common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { TipZoomMemoFormModule } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipPivotGridModule,
        DevExtremeModule,
        TipQaUiModule,
        TipUiSortableModule,
        ProcedureCodeFindFormModule,
        AssetFamilyFindFormModule,
        SupplierFindFormModule,
        TipAdminUiDrawerModule,
        TipInfoDrilldownModule,
        DataSegmentFindFormModule,
        TipValidationTypeInfoModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        DxCheckBoxModule,
        DxCheckBoxModule,
        AssetNumberFindFormModule,
        TipZoomMemoFormModule
    ],
    declarations: [GtMasterCalibrationComponent],})

class GtMasterCalibrationModule {};
export { GtMasterCalibrationModule };
