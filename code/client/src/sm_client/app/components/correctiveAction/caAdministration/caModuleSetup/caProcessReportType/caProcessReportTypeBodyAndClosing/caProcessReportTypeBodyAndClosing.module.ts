import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {CaProcessReportTypeBodyAndClosing} from "./caProcessReportTypeBodyAndClosing.component";
import {caProcessReportTypeBodyAndClosingState} from "./caProcessReportTypeBodyAndClosing.state";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "../../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                caProcessReportTypeBodyAndClosingState
            ]
        }),
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
    ],
    declarations: [CaProcessReportTypeBodyAndClosing]
})
class CaProcessReportTypeBodyAndClosingModule { }

export { CaProcessReportTypeBodyAndClosingModule };