import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { ChCauseCorrectiveActionComponent } from "./chCauseCorrectiveAction.component";
import { chCauseCorrectiveActionState } from "./chCauseCorrectiveAction.state";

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
        TipAttributeDirectivesModule,
        DataSegmentFindFormModule,
        TipZoomMemoFormModule,
        UIRouterModule.forChild({
          states: [
            chCauseCorrectiveActionState
          ]
        }),
    ],
    declarations: [
        ChCauseCorrectiveActionComponent
    ],
    exports: [
        ChCauseCorrectiveActionComponent
    ]
})
export class ChCauseCorrectiveActionModule{}