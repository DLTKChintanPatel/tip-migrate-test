import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { gtMasterStandardToolNumberRelationState } from "./gtMasterStandardToolNumberRelation.state";
import { GtMasterStandardToolNumberRelationComponent } from "./gtMasterStandardToolNumberRelation.component";
import { DevExtremeModule, DxCheckBoxModule, DxTextBoxModule } from "devextreme-angular";
import { TipPivotGridModule } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipPivotGridModule,
        DevExtremeModule,
        UIRouterModule.forChild({
            states: [gtMasterStandardToolNumberRelationState]
        }),
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        AssetNumberFindFormModule,
        DxTextBoxModule,
    ],
    declarations: [GtMasterStandardToolNumberRelationComponent],
})

class GtMasterStandardToolNumberRelationModule {};
export { GtMasterStandardToolNumberRelationModule };
