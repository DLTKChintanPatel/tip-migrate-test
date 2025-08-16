import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { ReassigneeFindFormModule } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { ApqProcessingComponent } from "./apqProcessing.component";
import { apqProcessingState } from "./apqProcessing.state";

@NgModule({
    imports: [
        CommonModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        DataSegmentFindFormModule,
        TipUiSortableModule,
        DragDropModule,
        TipQaUiModule,
        TipValidationTypeInfoModule,
        TipAdminUiDrawerModule,
        ReassigneeFindFormModule,
        UIRouterModule.forChild({
          states: [
            apqProcessingState
          ]
        }),
    ],
    declarations: [
        ApqProcessingComponent
    ],
    exports: [
        ApqProcessingComponent
    ]
})
export class ApqProcessingModule {}
