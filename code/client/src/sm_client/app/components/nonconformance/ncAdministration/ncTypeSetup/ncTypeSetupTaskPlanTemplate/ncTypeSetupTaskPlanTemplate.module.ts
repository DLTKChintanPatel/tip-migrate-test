import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { ModuleAccessGuard } from '../../guards/module-access.guard';
import { DevExtremeModule } from "devextreme-angular";

// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipAttachmentBarModule } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DevExtremeModule,
        GridModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./ncTypeSetupTaskPlanTemplate').then(m => m., )
  }
]),
        NcTypeSetupTaskPlanTemplate
    ],
})
class NcTypeSetupTaskPlanTemplateModule { }

export { NcTypeSetupTaskPlanTemplateModule };
