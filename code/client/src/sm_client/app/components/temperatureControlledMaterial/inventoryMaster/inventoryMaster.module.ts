import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { InventoryMasterComponent } from "./inventoryMaster.component";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipDownloadFileModule } from "../../tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { InventoryMasterListModule } from "./inventoryMasterList/inventoryMasterList.module";
import { InventoryModule } from "./inventory/inventory.module";
import { TipDateFieldModule } from "../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([]),
        TipAttachmentBarModule,
        GridModule,
        DxHtmlEditorModule,
        LoginIdFindFormModule,
        TipDownloadFileModule,
        DxTextBoxModule,
        TipAuditTrailModule,
        InventoryMasterListModule,
        InventoryModule,
        TipDateFieldModule],
    declarations: [InventoryMasterComponent],})
export class InventoryMasterModule {}