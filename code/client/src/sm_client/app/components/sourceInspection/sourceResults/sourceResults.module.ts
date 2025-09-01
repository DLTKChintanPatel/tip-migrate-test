

import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { DxHtmlEditorModule } from "devextreme-angular";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { ReassigneeFindFormModule } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module";
import { TipZoomMemoFormModule } from "src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module";
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        ReassigneeFindFormModule,
        TipAttachmentBarModule,
        DxHtmlEditorModule,
        TipZoomMemoFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./sourceResults.component').then(m => m., )
  }
]),
        SourceResultsComponent
    ],
})
export class SourceResultsModule {}

