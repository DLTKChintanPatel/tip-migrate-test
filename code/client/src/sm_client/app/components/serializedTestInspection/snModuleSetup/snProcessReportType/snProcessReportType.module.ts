import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SnProcessReportTypeListModule } from './snProcessReportTypeList/snProcessReportTypeList.module';
import { SnProcessReportTypeGeneralModule } from './snProcessReportTypeGeneral/snProcessReportTypeGeneral.module';
// MIGRATION: State files will be converted to Angular Router routes
//
// MIGRATION: State import disabled
import {SnProcessReportTypeBodyAndClosingModule} from "./snProcessReportTypeBodyAndClosing/snProcessReportTypeBodyAndClosing.module";
import { FormsModule } from '@angular/forms';

// MIGRATION: SnProcessReportType is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SnProcessReportTypeListModule,
        SnProcessReportTypeGeneralModule,
        SnProcessReportTypeBodyAndClosingModule
        // MIGRATION: SnProcessReportType is now standalone and loaded via routes
        // SnProcessReportType removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
class SnProcessReportTypeModule { }

export { SnProcessReportTypeModule };
