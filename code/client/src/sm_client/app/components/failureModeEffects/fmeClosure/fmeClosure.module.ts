import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TipValidationTypeInfoModule } from "../../tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module";
import { FmeClosureComponent } from "./fmeClosure.component";
import { fmeClosureState } from "./fmeClosure.state";

@NgModule({
    imports: [
        CommonModule,
        TipQaUiModule,
        TipUiSortableModule,
    DragDropModule,
        TipAdminUiDrawerModule,
        TipZoomMemoFormModule,
        TipInfoDrilldownModule,
        DataSegmentFindFormModule,
        TipValidationTypeInfoModule,
        UIRouterModule.forChild({
          states: [
            fmeClosureState
          ]
        }),
    ],
    declarations: [
        FmeClosureComponent
    ],
    exports: [
        FmeClosureComponent
    ]
})
export class FmeClosureModule {}