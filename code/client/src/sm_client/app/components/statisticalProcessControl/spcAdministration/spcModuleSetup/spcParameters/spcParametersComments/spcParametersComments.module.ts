import {FormsModule} from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { RouterModule } from "@angular/router";// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {spcParametersCommentsState} from [state file];
import {SpcParametersComments} from './spcParametersComments.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';
@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule],
    declarations: [SpcParametersComments],})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],})
class SpcParametersCommentsModule {
}

export {SpcParametersCommentsModule};
