import { NgModule  } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DevExtremeModule, DxCheckBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { TipAdminUiDrawerModule } from "src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { DataSegmentFindFormModule } from "src/sm_client/app/components/common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipValidationTypeInfoModule } from "src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { ProcedureCodeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { AssetFamilyFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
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
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./gtMasterCalibration.component').then(m => m.Component)
  }
]),
        DxCheckBoxModule,
        DxCheckBoxModule,
        AssetNumberFindFormModule,
        TipZoomMemoFormModule,
        GtMasterCalibrationComponent
    ],
})

class GtMasterCalibrationModule {};
export { GtMasterCalibrationModule };
