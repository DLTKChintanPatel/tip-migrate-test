import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { rskProcessReportTypeIntroductionState } from ...;
import { RskProcessReportTypeIntroduction } from './rskProcessReportTypeIntroduction.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import {TipAttributeDirectivesModule} from "../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {TipZoomMemoFormModule} from "../../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import {DxHtmlEditorModule} from "devextreme-angular";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        TipZoomMemoFormModule,
        DxHtmlEditorModule,
    ],
  declarations: [RskProcessReportTypeIntroduction]
})
class RskProcessReportTypeIntroductionModule { }

export { RskProcessReportTypeIntroductionModule };
