import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { gtMasterGridViewState } from "./gtMasterGridview.state";
import { GtMasterGridViewComponent } from "./gtMasterGridview.component";
import { DxCheckBoxModule } from "devextreme-angular";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { ContractFindFormModule } from "../../../common/findFormAngular/contractFindForm/contractFindForm.module";
import { CustomerFindFormModule } from "../../../common/findFormAngular/customerFindForm/customerFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { QueryBuilderModule } from "../../../tipBasicComponents/query-builder/query-builder.module";
import { TipPivotGridModule } from "../../../tipBasicComponents/tip-pivot-grid/tip-pivot-grid.module";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        QueryBuilderModule,
        TipPivotGridModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [gtMasterGridViewState]
        }),
        DxCheckBoxModule,
        ContractFindFormModule,
        CustomerFindFormModule,
        PartNumberFindFormModule,
        AssetFamilyFindFormModule,
    ],
    declarations: [GtMasterGridViewComponent],
})

class GtMasterGridViewModule {};
export { GtMasterGridViewModule };
