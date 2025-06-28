import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { poLineState } from "./poLine.state";
import { PoLine } from "./poLine.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { FormsModule } from "@angular/forms";
import { TipQaUiLabelModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui-label/tip-qa-ui-label.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DxCheckBoxModule } from "devextreme-angular";
import { ClauseIdFindFormModule } from "../../../common/findFormAngular/clause/clauseCodeFindForm.module";
import { RouteCodeFindFormModule } from "../../../common/findFormAngular/routeCodeFindForm/routeCodeFindForm.module";



@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
        UIRouterModule.forChild({
            states: [
                poLineState
            ]
        }),
        GridModule,
        FormsModule,
        TipQaUiLabelModule,
        TipQaUiModule,
        TipZoomMemoFormModule,
        DxCheckBoxModule,
        ClauseIdFindFormModule,
        RouteCodeFindFormModule
    ],
    declarations: [ PoLine ]
})

export class PoLineModule {};