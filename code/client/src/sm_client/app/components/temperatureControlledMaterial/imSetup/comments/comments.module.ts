import {FormsModule} from '@angular/forms';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import { RouterModule } from "@angular/router";
import {Comments} from './comments.component';
import {TipAttributeDirectivesModule} from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import {DxHtmlEditorModule} from "devextreme-angular";
import {CommonModule} from "@angular/common";
import {TipAttachmentBarModule} from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./commentsState').then(m => m.Comments)
  }
]),
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        Comments
    ],
})
class CommentsModule {
}

export {CommentsModule};
