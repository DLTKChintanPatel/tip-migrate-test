import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RiDefaultCriteria }  from './riDefaultCriteria.component';
import { riDefaultCriteriaState } from './riDefaultCriteria.state';
import { FormsModule } from "@angular/forms";
import { DxHtmlEditorModule, DxTextBoxModule } from "devextreme-angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { GridModule } from "../../tipBasicComponents/grid/grid.module";
import { TipAttachmentBarModule } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GridModule,
    DxTextBoxModule,
    TipAttachmentBarModule,
    UIRouterModule.forChild({
      states: [
        riDefaultCriteriaState
      ]
    }),
    DxHtmlEditorModule
  ],
  declarations: [ RiDefaultCriteria ],
  
})
class RiDefaultCriteriaModule { }

export { RiDefaultCriteriaModule };
