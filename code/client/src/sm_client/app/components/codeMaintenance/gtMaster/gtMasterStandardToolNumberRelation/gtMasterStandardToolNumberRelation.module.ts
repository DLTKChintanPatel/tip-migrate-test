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
import { GtMasterStandardToolNumberRelationComponent } from "./gtMasterStandardToolNumberRelation.component";
import { DevExtremeModule, DxCheckBoxModule, DxTextBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipPivotGridModule,
        DevExtremeModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        DxCheckBoxModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        AssetNumberFindFormModule,
        DxTextBoxModule
    ],
    declarations: [GtMasterStandardToolNumberRelationComponent],})

class GtMasterStandardToolNumberRelationModule {};
export { GtMasterStandardToolNumberRelationModule };
