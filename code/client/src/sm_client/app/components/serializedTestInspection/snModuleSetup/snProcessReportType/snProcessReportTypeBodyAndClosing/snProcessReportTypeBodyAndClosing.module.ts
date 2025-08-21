import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {SnProcessReportTypeBodyAndClosing} from "./snProcessReportTypeBodyAndClosing.component";
// MIGRATION: State import disabled
// import {snProcessReportTypeBodyAndClosingState} from [state file];
import {DxHtmlEditorModule} from "devextreme-angular";
import { TipZoomMemoFormModule } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module';

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately,
        DxHtmlEditorModule,
        TipZoomMemoFormModule],
    declarations: [SnProcessReportTypeBodyAndClosing],})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class SnProcessReportTypeBodyAndClosingModule { }

export { SnProcessReportTypeBodyAndClosingModule };