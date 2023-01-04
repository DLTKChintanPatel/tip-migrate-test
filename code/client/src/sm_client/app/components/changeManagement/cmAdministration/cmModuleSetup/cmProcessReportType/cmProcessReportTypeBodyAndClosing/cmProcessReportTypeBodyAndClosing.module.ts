import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {CmProcessReportTypeBodyAndClosing} from "./cmProcessReportTypeBodyAndClosing.component";
import {cmProcessReportTypeBodyAndClosingState} from "./cmProcessReportTypeBodyAndClosing.state";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "../../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                cmProcessReportTypeBodyAndClosingState
            ]
        }),
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
    ],
    declarations: [CmProcessReportTypeBodyAndClosing]
})
class CmProcessReportTypeBodyAndClosingModule { }

export { CmProcessReportTypeBodyAndClosingModule };