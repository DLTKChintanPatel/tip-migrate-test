import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SfeInstructionsComponent } from "./sfeInstructions.component";
import { sfeInstructionsState } from "./sfeInstructions.state";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipZoomZoomImageModule } from "../../common/tipZoomZoomImage/tipZoomZoomImage.module";
import { BrowserModule } from "@angular/platform-browser";
import { SpecInstComponentModule } from "../../tipCommonComponents/specInstComponent/specInstComponent.module";

@NgModule({
  imports: [
      CommonModule,
      GridModule,
      FormsModule,
		TipTrimSpaceModule,
      BrowserModule,
      TipAttachmentBarModule,
      TipQaUiModule,
      TipAttributeDirectivesModule,
      DxHtmlEditorModule,
      TipZoomZoomImageModule,
      SpecInstComponentModule,
      UIRouterModule.forChild({
        states: [
          sfeInstructionsState
        ]
      }),
  ],
  declarations: [
      SfeInstructionsComponent
  ],
  exports: [
      SfeInstructionsComponent
  ]
})
export class SfeInstructionsModule {}
