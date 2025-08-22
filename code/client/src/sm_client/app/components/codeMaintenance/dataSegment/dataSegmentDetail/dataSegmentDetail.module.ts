import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DataSegmentDetail } from './dataSegmentDetail.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule, DxTextBoxModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetFamilyFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { InventoryItemNumberFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/inventoryItemNumberFindForm/inventoryItemNumberFindForm.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        AssetFamilyFindFormModule, AssetNumberFindFormModule,
        InventoryItemNumberFindFormModule,
        DataSegmentDetail
    ],
})
class DataSegmentDetailModule { }

export { DataSegmentDetailModule };
