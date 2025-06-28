import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { dataSegmentDetailState } from './dataSegmentDetail.state';
import { DataSegmentDetail } from './dataSegmentDetail.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxCheckBoxModule, DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { InventoryItemNumberFindFormModule } from "../../../common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        DxCheckBoxModule,
        DxTextBoxModule,
        FormsModule,
		TipTrimSpaceModule,
        GridModule,
        TipAttributeDirectivesModule,
        TipQaUiModule,
        UIRouterModule.forChild({
            states: [ dataSegmentDetailState ]
        }),
        AssetFamilyFindFormModule,
        AssetNumberFindFormModule,
        InventoryItemNumberFindFormModule
    ],
    declarations: [DataSegmentDetail]
})
class DataSegmentDetailModule { }

export { DataSegmentDetailModule };
