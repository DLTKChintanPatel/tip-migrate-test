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
import { ChProcessReportTypeIntroduction } from './chProcessReportTypeIntroduction.component';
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
        ChProcessReportTypeIntroduction
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class ChProcessReportTypeIntroductionModule { }

export { ChProcessReportTypeIntroductionModule };
