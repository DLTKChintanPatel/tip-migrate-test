import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { apqVoidFormState } from './apqVoidForm.state';
import {ApqVoidForm } from './apqVoidForm.component';
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { TipAttachmentBarModule } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CommonModule } from "@angular/common";
import { TipQaUiModule } from "../../../tipBasicComponents/tip-qa-ui/tip-qa-ui.module";

@NgModule({
  imports: [
    FormsModule,
    DxCheckBoxModule,
    TipAttributeDirectivesModule,
    TipAttachmentBarModule,
    DxHtmlEditorModule,
    CommonModule,
    TipQaUiModule,
    UIRouterModule.forChild({
      states: [
        apqVoidFormState
      ]
    }),
  ],
  declarations: [ApqVoidForm]
})
class ApqVoidFormModule { }

export { ApqVoidFormModule };