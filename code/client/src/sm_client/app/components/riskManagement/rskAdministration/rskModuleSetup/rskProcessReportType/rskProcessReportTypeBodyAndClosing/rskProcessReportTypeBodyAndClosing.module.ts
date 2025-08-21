import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {RskProcessReportTypeBodyAndClosing} from "./rskProcessReportTypeBodyAndClosing.component";
// MIGRATION: State import disabled
// import {rskProcessReportTypeBodyAndClosingState} from [state file];
import {DxHtmlEditorModule} from "devextreme-angular";
import { TipZoomMemoFormModule } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module';

@NgModule({
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        RskProcessReportTypeBodyAndClosing
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class RskProcessReportTypeBodyAndClosingModule { }

export { RskProcessReportTypeBodyAndClosingModule };