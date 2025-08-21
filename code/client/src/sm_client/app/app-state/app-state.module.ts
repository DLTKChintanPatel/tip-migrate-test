import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

// MIGRATION: Replacing UI-Router AppStateComponent with Angular Router structure
// 
import { AppStateComponent } from "./app-state.component";
// 
// MIGRATION: State import disabled
// import { appState } from [state file];
// MIGRATION: UI-Router import disabled during Angular Router migration
// // // The AppStateComponent functionality is now handled by AppShellComponent
// and Angular Router in app-routing.module.ts

@NgModule({
    imports: [ 
        CommonModule,
        RouterModule, // Using Angular Router instead of UIRouterModule
    ],
    declarations: [
        AppStateComponent // REVERTED: Follow Angular 18 pattern exactly - components may have been auto-converted
    ],
    exports: [
        // Keeping module for compatibility during migration
        // Will be removed once migration is complete
    ],
})
class AppStateModule { }
export { AppStateModule };