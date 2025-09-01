import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DxCheckBoxModule, DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
import { CommonModule } from "@angular/common";
import { TipQaUiModule } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module';

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        CommonModule,
        TipQaUiModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./apqVoidForm').then(m => m., )
  }
]),
        ApqVoidForm
    ],
})
class ApqVoidFormModule { }

export { ApqVoidFormModule };