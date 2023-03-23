import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { SfeInstructionsComponent } from "./sfeInstructions.component";
import { sfeInstructionsState } from "./sfeInstructions.state";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipQaUiModule } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
  imports: [
      CommonModule,
      GridModule,
      FormsModule,
      TipAttachmentBarModule,
      TipQaUiModule,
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