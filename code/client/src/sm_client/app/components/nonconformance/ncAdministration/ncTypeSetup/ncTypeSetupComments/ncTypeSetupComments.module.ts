import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcTypeSetupComments }  from './ncTypeSetupComments.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupCommentsState } from ...;
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    DxHtmlEditorModule,
    TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ NcTypeSetupComments ],
  
})
class NcTypeSetupCommentsModule { }

export { NcTypeSetupCommentsModule };
