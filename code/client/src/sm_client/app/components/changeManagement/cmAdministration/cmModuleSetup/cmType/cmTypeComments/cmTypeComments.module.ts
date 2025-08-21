import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { DxHtmlEditorModule } from "devextreme-angular";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CmTypeCommentsComponent } from "./cmTypeComments.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
  imports: [
    DxHtmlEditorModule,
    TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
  declarations: [ CmTypeCommentsComponent ],})
class CmTypeCommentsModule { }

export { CmTypeCommentsModule };
