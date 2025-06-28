import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";
import { EndUsePartModelFormViewState } from './endUsePartModelFormView.state';
import { EndUsePartModelFormView } from './endUsePartModelFormView.component';
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    TipAttachmentBarModule,
    DxHtmlEditorModule,
    UIRouterModule.forChild({
      states: [
        EndUsePartModelFormViewState
      ]
    }),
  ],
  declarations: [EndUsePartModelFormView]
})
class EndUsePartModelFormViewModule { }

export { EndUsePartModelFormViewModule };