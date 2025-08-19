import { TipAttachmentBarModule } from './../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { RiCommonCriteriaDetail } from "./riCommonCriteriaDetail.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { riCommonCriteriaDetailState } from ...;
import { FormsModule } from "@angular/forms";
import { DxHtmlEditorModule, DxTextBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { AssetFamilyFindFormModule } from '../../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.module';
import { AssetNumberFindFormModule } from '../../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.module';
import { TipInfoDrilldownModule } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.module';
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
		TipTrimSpaceModule,
      GridModule,
      AssetNumberFindFormModule,
      AssetFamilyFindFormModule,
      TipInfoDrilldownModule,
      TipAttachmentBarModule,
      DxHtmlEditorModule,
      DxTextBoxModule,
      TipAttributeDirectivesModule,
      TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ RiCommonCriteriaDetail ],
})

class RiCommonCriteriaDetailModule { }

