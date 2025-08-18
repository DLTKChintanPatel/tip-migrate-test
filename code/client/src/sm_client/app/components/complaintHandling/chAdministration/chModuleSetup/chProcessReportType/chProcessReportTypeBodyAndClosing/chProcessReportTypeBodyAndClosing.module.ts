import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: UI-Router import disabled during Angular Router migration
// import {UIRouterModule} from "@uirouter/angular";
import { RouterModule } from "@angular/router";import {ChProcessReportTypeBodyAndClosing} from "./chProcessReportTypeBodyAndClosing.component";
// MIGRATION: UI-Router state disabled during Angular Router migration
// import {chProcessReportTypeBodyAndClosingState} from "./chProcessReportTypeBodyAndClosing.state";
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
    declarations: [ChProcessReportTypeBodyAndClosing]
})
class ChProcessReportTypeBodyAndClosingModule { }

export { ChProcessReportTypeBodyAndClosingModule };