import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { commonCalibrationDetailState } from "./commonCalibrationDetail.state";
import { CommonCalibrationDetailComponent } from "./commonCalibrationDetail.component";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { AssetNumberFindFormModule } from "../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module";
import { AssetFamilyFindFormModule } from "../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module";
import { BrowserModule } from "@angular/platform-browser";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    BrowserModule,
    GridModule,
    TipAttributeDirectivesModule,
    DxHtmlEditorModule,
    DxTextBoxModule,
    TipAttachmentBarModule,
    TipDateFieldModule,
    AssetNumberFindFormModule,
    AssetFamilyFindFormModule,
    UIRouterModule.forChild({
      states: [commonCalibrationDetailState]
    }),
  ],
  declarations: [CommonCalibrationDetailComponent],
})
export class CommonCalibrationDetailModule {}
