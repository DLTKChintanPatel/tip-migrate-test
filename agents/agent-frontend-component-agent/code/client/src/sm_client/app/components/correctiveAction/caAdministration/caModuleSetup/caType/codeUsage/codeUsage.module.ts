import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { caTypeCodeUsageState } from "./codeUsage.state";
import { CaTypeCodeUsage } from "./codeUsage.component";
import { ProcessFindFormModule } from "../../../../../common/findFormAngular/processFindForm/processFindForm.module";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "../../../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { TipZoomMemoFormModule } from "../../../../../common/tipZoomMemoForm/tipZoomMemoForm.module";
import { GridModule } from "../../../../../tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    GridModule,
    ProcessFindFormModule,
    TipAttachmentBarModule,
    DxHtmlEditorModule,
    TipZoomMemoFormModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        caTypeCodeUsageState
      ]
    }),
  ],
  declarations: [ CaTypeCodeUsage ],
  
})
class CaTypeCodeUsageModule { }

export { CaTypeCodeUsageModule };
