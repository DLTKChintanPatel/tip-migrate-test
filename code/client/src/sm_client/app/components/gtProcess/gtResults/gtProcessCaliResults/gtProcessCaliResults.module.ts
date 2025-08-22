import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { StandardTextFindFormModule } from "src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.module";
import { LinkedNcCreationPromptModule } from "../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { GtProcessCaliResultsComponent } from "./gtProcessCaliResults.component";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipDownloadFileModule } from "src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipQaUiModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        TipDownloadFileModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ReassigneeFindFormModule, TipInfoDrilldownModule,
        SupplierFindFormModule,
        LocationFindFormModule,
        AssetNumberFindFormModule,
        StandardTextFindFormModule,
        LinkedNcCreationPromptModule,
        DxTextBoxModule,
        GtProcessCaliResultsComponent
    ],
})

export class GtProcessCaliResultsModule {}
