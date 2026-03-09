import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DelaAssistantComponent } from './delaAssistant.component';

/**
 * Dela AI Assistant Module
 *
 * NOTE: DelaAssistantComponent is now a standalone component.
 * This module exists only for backwards compatibility.
 *
 * For Angular 20+, import DelaAssistantComponent directly instead:
 * import { DelaAssistantComponent } from './delaAssistant.component';
 *
 * Usage:
 * In standalone components:
 * @Component({
 *   standalone: true,
 *   imports: [DelaAssistantComponent]
 * })
 *
 * In NgModules (legacy):
 * @NgModule({
 *   imports: [DelaAssistantModule]
 * })
 *
 * @author Ramesh
 * @version 2.0.0
 */
@NgModule({
    imports: [
        CommonModule,
        DelaAssistantComponent  // Import the standalone component
    ],
    exports: [
        DelaAssistantComponent  // Re-export it for modules that import this module
    ]
})
export class DelaAssistantModule {
    constructor() {
        console.log('[Dela Assistant Module] Module loaded successfully');
    }
}
