import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipLinkedCaCreationPromptModule } from "../../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.module";
import { RskTaskPlanComponent } from "./rskTaskPlan.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipTaskPlanCommonModule } from 'src/sm_client/app/components/tipProcessComponents/tipTaskPlanCommon/tipTaskPlanCommon.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        DxHtmlEditorModule,
        DxTextBoxModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        ReassigneeFindFormModule,
        TipLinkedCaCreationPromptModule,
        TipTaskPlanCommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ RskTaskPlanComponent ],
    exports: [],})
export class RskTaskPlanModule {}
