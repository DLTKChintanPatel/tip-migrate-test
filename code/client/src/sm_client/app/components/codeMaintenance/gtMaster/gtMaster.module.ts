import { NgModule  } from "@angular/core";
// MIGRATION: Simplified module - child modules removed as components now use lazy loading with loadComponent
// Routes configured in app-routing.module.ts using standalone components
import { GtMasterComponent } from "./gtMaster.component";

@NgModule({
    imports: [
        // MIGRATION: Only importing the standalone component
        // All child components are lazy loaded via app-routing.module.ts
        GtMasterComponent
    ],
})

export class GtMasterModule {}
