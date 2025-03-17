import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { RiFaiInspect } from "./riFaiInspect.component";
import { riFaiInspectState } from "./riFaiInspect.state";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
      FormsModule,
		TipTrimSpaceModule,
      CommonModule,
      GridModule,
      TipAttributeDirectivesModule,
      DxHtmlEditorModule,
      TipAttachmentBarModule,
      TipDateFieldModule,
      UIRouterModule.forChild({
          states: [
            riFaiInspectState
          ]
        }),
    ],
    declarations: [ RiFaiInspect ],
  })
  class RiFaiInspectModule { }
  
  export { RiFaiInspectModule };