import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: Replacing UI-Router with Angular Router
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import {CmProcessReportTypeBodyAndClosing} from "./cmProcessReportTypeBodyAndClosing.component";
// MIGRATION: State files will be converted to Angular Router routes
// import {cmProcessReportTypeBodyAndClosingState} from "./cmProcessReportTypeBodyAndClosing.state";
import {DxHtmlEditorModule} from "devextreme-angular";
import {TipZoomMemoFormModule} from "../../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
    ],
    declarations: [CmProcessReportTypeBodyAndClosing]
})
class CmProcessReportTypeBodyAndClosingModule { }

export { CmProcessReportTypeBodyAndClosingModule };