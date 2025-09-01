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
import { DevExtremeModule, DxCheckBoxModule, DxTextBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "src/sm_client/app/components/tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipPivotGridModule,
        DevExtremeModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./gtMasterStandardToolNumberRelation.component').then(m => m.Component)
  }
]),
        DxCheckBoxModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        AssetNumberFindFormModule,
        DxTextBoxModule,
        GtMasterStandardToolNumberRelationComponent
    ],
})

class GtMasterStandardToolNumberRelationModule {};
export { GtMasterStandardToolNumberRelationModule };
