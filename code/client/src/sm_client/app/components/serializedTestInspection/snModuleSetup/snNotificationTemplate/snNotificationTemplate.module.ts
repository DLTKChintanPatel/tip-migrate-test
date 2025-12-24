import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GenericNotificationTemplateModule } from "src/sm_client/app/components/codeMaintenance/genericNotificationTemplate/genenricNotificationTemplate.module";
// MIGRATION: State files will be converted to Angular Router routes
//
// MIGRATION: State import disabled

// MIGRATION: SnNotificationTemplate is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        GenericNotificationTemplateModule
        // MIGRATION: SnNotificationTemplate is now standalone and loaded via routes
        // SnNotificationTemplate removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
class SnNotificationTemplateModule { }

export { SnNotificationTemplateModule };