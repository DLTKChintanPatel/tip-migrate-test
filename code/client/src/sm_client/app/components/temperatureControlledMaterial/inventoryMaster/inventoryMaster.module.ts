import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { inventoryMasterState } from "./inventoryMaster.state";
import { InventoryMasterComponent } from "./inventoryMaster.component";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { DxCheckBoxModule, DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { InventoryMasterListModule } from "./inventoryMasterList/inventoryMasterList.module";
import { InventoryModule } from "./inventory/inventory.module";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { TipConditionFormatModule } from "../../tipBasicComponents/tip-condition-format/tip-condition-format.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        UIRouterModule.forChild({
            states: [inventoryMasterState]
        }),
        TipAttachmentBarModule,
        GridModule,
        DxHtmlEditorModule,
        LoginIdFindFormModule,
        TipDownloadFileModule,
        DxTextBoxModule,
        TipAuditTrailModule,
        InventoryMasterListModule,
        InventoryModule,
        TipDateFieldModule,
        TipAttributeDirectivesModule,
        TipDateFieldModule,
        DxCheckBoxModule,
        TipConditionFormatModule,
        CommonModule
    ],
    declarations: [InventoryMasterComponent]
})
class InventoryMasterModule {};
export { InventoryMasterModule };