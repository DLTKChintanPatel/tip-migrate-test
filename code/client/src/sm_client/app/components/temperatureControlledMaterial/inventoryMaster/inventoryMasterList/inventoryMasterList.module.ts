import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { NgModule } from "@angular/core";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { InventoryMasterListComponent } from "./inventoryMasterList.component";
import { QueryBuilderModule } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";
import { FormsModule } from "@angular/forms";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { DxCheckBoxModule, DxHtmlEditorModule } from "devextreme-angular";
import { TipConditionFormatModule } from "src/sm_client/app/components/tipBasicComponents/tip-condition-format/tip-condition-format.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        GridModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        QueryBuilderModule,
        TipDateFieldModule,
        TipAttributeDirectivesModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        DxCheckBoxModule,
        TipConditionFormatModule,
        InventoryMasterListComponent
    ],
})
class InventoryMasterListModule {};
export {InventoryMasterListModule};