import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../guards/module-access.guard';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { LoginIdFindFormModule } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { InventoryMasterListModule } from "./inventoryMasterList/inventoryMasterList.module";
import { InventoryModule } from "./inventory/inventory.module";
import { TipDateFieldModule } from "src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./inventoryMaster.component').then(m => m.InventoryMasterComponent),
    children: []
  }
]),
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
})
export class InventoryMasterModule {}