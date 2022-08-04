import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {ChProcessReportTypeBodyAndClosing} from "./chProcessReportTypeBodyAndClosing.component";
import {chProcessReportTypeBodyAndClosingState} from "./chProcessReportTypeBodyAndClosing.state";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "../../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                chProcessReportTypeBodyAndClosingState
            ]
        }),
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
    ],
    declarations: [ChProcessReportTypeBodyAndClosing]
})
class ChProcessReportTypeBodyAndClosingModule { }

export { ChProcessReportTypeBodyAndClosingModule };