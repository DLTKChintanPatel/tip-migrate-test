import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { LinkedNcCreationPromptModule } from "../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { StandardTextFindFormModule } from "../../../common/findFormAngular/standardTextFindForm/standardTextFindForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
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

        LinkedNcCreationPromptModule,StandardTextFindFormModule,
        AssetNumberFindFormModule,
        LocationFindFormModule,
        SupplierFindFormModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        MaintenanceDetailsModule],
    declarations: [GtProcessPmResultsComponent],})

export class GtProcessPmResultsModule {}