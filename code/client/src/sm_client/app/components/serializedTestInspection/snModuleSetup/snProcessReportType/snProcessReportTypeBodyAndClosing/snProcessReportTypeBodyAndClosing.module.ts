import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import {FormsModule} from "@angular/forms";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
// MIGRATION: State import disabled
// import {snProcessReportTypeBodyAndClosingState} from [state file];
import {DxHtmlEditorModule} from "devextreme-angular";
import { TipZoomMemoFormModule } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module';

// MIGRATION: SnProcessReportTypeBodyAndClosing is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately,
        DxHtmlEditorModule,
        TipZoomMemoFormModule
        // MIGRATION: SnProcessReportTypeBodyAndClosing is now standalone and loaded via routes
        // SnProcessReportTypeBodyAndClosing removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
class SnProcessReportTypeBodyAndClosingModule { }

export { SnProcessReportTypeBodyAndClosingModule };