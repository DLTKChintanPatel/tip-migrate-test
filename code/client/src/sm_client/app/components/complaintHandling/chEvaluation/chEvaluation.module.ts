import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CorrectiveActionFindFormModule } from "../../common/findFormAngular/correctiveActionFindForm/correctiveActionFindForm.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { DefectCodeFindFormModule } from "../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { ChEvaluationComponent } from "./chEvaluation.component";
import { chEvaluationState } from "./chEvaluation.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        DragDropModule,
        TipInfoDrilldownModule,
        DataSegmentFindFormModule,
        TipZoomMemoFormModule,
        DefectCodeFindFormModule,
        TipAttributeDirectivesModule,
        CorrectiveActionFindFormModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        UIRouterModule.forChild({
          states: [
            chEvaluationState
          ]
        }),
    ],
    declarations: [
        ChEvaluationComponent
    ],
    exports: [
        ChEvaluationComponent
    ]
})
export class ChEvaluationModule{}