import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { UIRouterModule } from "@uirouter/angular";
import { gtProcessPmResultsState } from "./gtProcessPmResults.state";
import { LinkedNcCreationPromptModule } from "../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.module";
import { StandardTextFindFormModule } from "../../../common/findFormAngular/standardTextFindForm/standardTextFindForm.module";
import { LocationFindFormModule } from "../../../common/findFormAngular/locationFindForm/locationFindForm.module";
import { SupplierFindFormModule } from "../../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { TipInfoDrilldownModule } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { ReassigneeFindFormModule } from "../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { GtProcessPmResultsComponent } from "./gtProcessPmResults.component";
import { MaintenanceDetailsModule } from "../../../gageAndTool/common/maintenanceDetails-angular/maintenanceDetails.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipQaUiModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
            states: [
                gtProcessPmResultsState,
            ],
        }),
        LinkedNcCreationPromptModule,
        StandardTextFindFormModule,
        AssetNumberFindFormModule,
        LocationFindFormModule,
        SupplierFindFormModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        MaintenanceDetailsModule,
    ],
    declarations: [GtProcessPmResultsComponent],
})

export class GtProcessPmResultsModule {  }