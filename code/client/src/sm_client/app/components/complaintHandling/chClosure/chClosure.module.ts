import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DataSegmentFindFormModule } from "../../common/findFormAngular/dataSegmentFindForm/dataSegmentFindForm.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { TipZoomMemoFormModule } from "../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAdminUiDrawerModule } from "../../tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipUiSortableModule } from "../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module";
import { ChClosureComponent } from "./chClosure.component";
import { chClosureState } from "./chClosure.state";
import { StandardTextFindFormModule } from "../../common/findFormAngular/standardTextFindForm/standardTextFindForm.module";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipAdminUiDrawerModule,
        TipQaUiModule,
        TipUiSortableModule,
        TipInfoDrilldownModule,
        DataSegmentFindFormModule,
        TipZoomMemoFormModule,
        TipAttributeDirectivesModule,
        StandardTextFindFormModule,
        UIRouterModule.forChild({
          states: [
            chClosureState
          ]
        }),
    ],
    declarations: [
        ChClosureComponent
    ],
    exports: [
        ChClosureComponent
    ]
})
export class ChClosureModule{}