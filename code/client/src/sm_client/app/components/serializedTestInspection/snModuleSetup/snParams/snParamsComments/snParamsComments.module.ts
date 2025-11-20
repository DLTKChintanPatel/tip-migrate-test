import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipAttachmentBarModule } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.module';

// MIGRATION: SnParamsComments is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxHtmlEditorModule,
        TipAttachmentBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
])
        // MIGRATION: SnParamsComments is now standalone and loaded via routes
        // SnParamsComments removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
export class SnparamscommentsModule {}