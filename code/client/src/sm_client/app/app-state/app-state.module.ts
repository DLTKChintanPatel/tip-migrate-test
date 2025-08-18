import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

// MIGRATION: Replacing UI-Router AppStateComponent with Angular Router structure
// import { AppStateComponent } from "./app-state.component";
// import { appState } from "./app.state";
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";

// The AppStateComponent functionality is now handled by AppShellComponent
// and Angular Router in app-routing.module.ts

@NgModule({
    imports: [ 
        CommonModule,
        RouterModule // Using Angular Router instead of UIRouterModule
    ],
    declarations: [
        // AppStateComponent no longer needed - functionality moved to AppShellComponent
    ],
    exports: [
        // Keeping module for compatibility during migration
        // Will be removed once migration is complete
    ]
})
class AppStateModule { }
export { AppStateModule };