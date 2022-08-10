import {NgModule} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {NcProcessReportTypeBodyAndClosing} from "./ncProcessReportTypeBodyAndClosing.component";
import {ncProcessReportTypeBodyAndClosingState} from "./ncProcessReportTypeBodyAndClosing.state";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                ncProcessReportTypeBodyAndClosingState
            ]
        }),
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
    ],
    declarations: [NcProcessReportTypeBodyAndClosing]
})
class NcProcessReportTypeBodyAndClosingModule { }

export { NcProcessReportTypeBodyAndClosingModule };