import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { reportSetupState } from './reportSetup.state';
import { ReportSetup } from './reportSetup.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { TipZoomMemoFormModule } from '../../../common/tipZoomMemoForm/tipZoomMemoForm.module';
import { DxHtmlEditorModule } from 'devextreme-angular';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    TipZoomMemoFormModule,
    DxHtmlEditorModule,
    UIRouterModule.forChild({
      states: [
        reportSetupState
      ]
    }),
  ],
  declarations: [ReportSetup]
})
class ReportSetupModule { }

export { ReportSetupModule };
