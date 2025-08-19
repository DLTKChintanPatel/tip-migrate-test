import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { reportSetupState } from ...;
import { ReportSetup } from './reportSetup.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from "@angular/router";import { TipZoomMemoFormModule } from '../../../common/tipZoomMemoForm/tipZoomMemoForm.module';
import { DxHtmlEditorModule } from 'devextreme-angular';


@NgModule({
  imports: [
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    TipZoomMemoFormModule,
    DxHtmlEditorModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ReportSetup]
})
class ReportSetupModule { }

export { ReportSetupModule };
