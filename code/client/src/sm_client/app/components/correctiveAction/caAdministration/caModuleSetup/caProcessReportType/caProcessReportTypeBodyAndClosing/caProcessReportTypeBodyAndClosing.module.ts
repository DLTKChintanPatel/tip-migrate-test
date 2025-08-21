import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import {CaProcessReportTypeBodyAndClosing} from "./caProcessReportTypeBodyAndClosing.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// import {caProcessReportTypeBodyAndClosingState} from [state file];
import {DxHtmlEditorModule} from "devextreme-angular";
import { TipZoomMemoFormModule } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule],
    declarations: [CaProcessReportTypeBodyAndClosing],})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class CaProcessReportTypeBodyAndClosingModule { }

export { CaProcessReportTypeBodyAndClosingModule };