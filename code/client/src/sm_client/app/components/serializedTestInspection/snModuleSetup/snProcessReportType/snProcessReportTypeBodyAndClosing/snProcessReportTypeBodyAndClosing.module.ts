import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {SnProcessReportTypeBodyAndClosing} from "./snProcessReportTypeBodyAndClosing.component";
import {snProcessReportTypeBodyAndClosingState} from "./snProcessReportTypeBodyAndClosing.state";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                snProcessReportTypeBodyAndClosingState
            ]
        }),
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
    ],
    declarations: [SnProcessReportTypeBodyAndClosing]
})
class SnProcessReportTypeBodyAndClosingModule { }

export { SnProcessReportTypeBodyAndClosingModule };