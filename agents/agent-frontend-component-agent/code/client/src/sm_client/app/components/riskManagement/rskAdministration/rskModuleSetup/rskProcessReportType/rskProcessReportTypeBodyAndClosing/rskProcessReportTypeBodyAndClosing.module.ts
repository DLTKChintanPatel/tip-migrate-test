import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {RskProcessReportTypeBodyAndClosing} from "./rskProcessReportTypeBodyAndClosing.component";
import {rskProcessReportTypeBodyAndClosingState} from "./rskProcessReportTypeBodyAndClosing.state";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "../../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                rskProcessReportTypeBodyAndClosingState
            ]
        }),
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
    ],
    declarations: [RskProcessReportTypeBodyAndClosing]
})
class RskProcessReportTypeBodyAndClosingModule { }

export { RskProcessReportTypeBodyAndClosingModule };