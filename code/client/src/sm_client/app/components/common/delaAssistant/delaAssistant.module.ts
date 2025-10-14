import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DelaAssistantComponent } from './delaAssistant.component';

/**
 * Dela AI Assistant Module
 *
 * This module encapsulates the Dela AI Assistant component.
 * It's designed to be imported into the main app module with zero impact
 * on existing functionality.
 *
 * Key features:
 * - Self-contained module with no external dependencies beyond Angular common
 * - Uses CUSTOM_ELEMENTS_SCHEMA to support Dela's web components
 * - Can be lazy-loaded if needed for performance optimization
 *
 * Usage:
 * Import this module in your app.module.ts:
 *
 * import { DelaAssistantModule } from './components/common/delaAssistant/delaAssistant.module';
 *
 * @NgModule({
 *   imports: [
 *     // ... other imports
 *     DelaAssistantModule
 *   ]
 * })
 * export class AppModule { }
 *
 * Then use the component in your templates:
 * <dela-assistant></dela-assistant>
 *
 * @author TIP Development Team
 * @version 1.0.0
 */
@NgModule({
    declarations: [
        DelaAssistantComponent
    ],
    imports: [
        CommonModule
    ],
    exports: [
        DelaAssistantComponent
    ],
    schemas: [
        CUSTOM_ELEMENTS_SCHEMA  // Required to use custom web components like <deltek-assistant>
    ]
})
export class DelaAssistantModule {
    constructor() {
        console.log('[Dela Assistant Module] Module loaded successfully');
    }
}
