import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipZoomZoomImageModule } from "src/sm_client/app/components/common/tipZoomZoomImage/tipZoomZoomImage.module";
// import { SpecInstComponentModule  } from './sfeInstructions.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttachmentBarModule,
        TipQaUiModule,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule,
        TipZoomZoomImageModule,
        // SpecInstComponentModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./sfeInstructions.component').then(m => m.SpecInstComponentModule)
  }
]),
        SfeInstructionsComponent
    ],
    exports: [
        ],
})
export class SfeInstructionsModule {}
