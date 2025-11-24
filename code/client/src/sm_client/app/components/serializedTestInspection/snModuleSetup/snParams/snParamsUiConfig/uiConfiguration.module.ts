import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { LanguageOptionsModule } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.module';
import { TipZoomMemoFormModule } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.module';
// MIGRATION: State files will be converted to Angular Router routes
//
// MIGRATION: State import disabled
// import { UiConfigTcDetailModule } from './uiConfiguration.component';

// MIGRATION: UiConfiguration is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        LanguageOptionsModule,
        TipZoomMemoFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
        // MIGRATION: UiConfiguration is now standalone and loaded via routes
        // UiConfiguration removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ]
})
class UiConfigurationModule { }

export { UiConfigurationModule };
