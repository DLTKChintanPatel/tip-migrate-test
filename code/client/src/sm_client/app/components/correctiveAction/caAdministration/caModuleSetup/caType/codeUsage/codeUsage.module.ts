import { NgModule } from "@angular/core";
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
  entryComponents: []
})
class CaTypeCodeUsageModule { }

export { CaTypeCodeUsageModule };
