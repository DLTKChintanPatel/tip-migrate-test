import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { SupplierFindFormModule } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.module";
import { SurveyApprovalFindFormModule } from "../../common/findFormAngular/surveyApprovalFindForm/surveyApprovalFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { SmSurveyResultsComponent } from "./smSurveyResults.component";
import { smSurveyResultsState } from "./smSurveyResults.state";
import { LoginIdFindFormModule } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        TipAttachmentBarModule,
        TipUiSortableModule,
        DragDropModule,
        TipQaUiModule,
        TipValidationTypeInfoModule,
        TipAdminUiDrawerModule,
        SupplierFindFormModule,
        TipZoomMemoFormModule,
        DataSegmentFindFormModule,
        TipInfoDrilldownModule,
        SurveyApprovalFindFormModule,
        LoginIdFindFormModule,
        UIRouterModule.forChild({
        states: [
            smSurveyResultsState
        ]
        }),
    ],
    declarations: [
        SmSurveyResultsComponent
    ],
    exports: [
    ]
})
export class SmSurveyResultsModule {}