import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { CaProcessReportTypeIntroduction } from './caProcessReportTypeIntroduction.component';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {TipZoomMemoFormModule} from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { DxHtmlEditorModule } from 'devextreme-angular';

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
        CaProcessReportTypeIntroduction
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class CaProcessReportTypeIntroductionModule { }

export { CaProcessReportTypeIntroductionModule };
