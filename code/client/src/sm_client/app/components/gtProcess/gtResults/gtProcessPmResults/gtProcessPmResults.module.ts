import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { LinkedNcCreationPromptModule } from "../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { StandardTextFindFormModule } from "src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.module";
import { LocationFindFormModule } from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.module";
import { SupplierFindFormModule } from "src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { AssetNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { GtProcessPmResultsComponent } from "./gtProcessPmResults.component";
import { MaintenanceDetailsModule } from "src/sm_client/app/components/gageAndTool/common/maintenanceDetails-angular/maintenanceDetails.module";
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        LinkedNcCreationPromptModule, StandardTextFindFormModule,
        AssetNumberFindFormModule,
        LocationFindFormModule,
        SupplierFindFormModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        MaintenanceDetailsModule,
        GtProcessPmResultsComponent
    ],
})

export class GtProcessPmResultsModule {}