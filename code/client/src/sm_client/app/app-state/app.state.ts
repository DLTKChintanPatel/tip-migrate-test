// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app -> /app (root application state)

import { Route } from '@angular/router';
import { AppStateComponent } from "./app-state.component";

export const appRoute: Route = {
    path: "app",
    component: AppStateComponent,
    children: [] // Root route with child routes
};

export const appState = appRoute;

// Migration completed: Converted from UI-Router state to Angular Router Route
// Note: abstract: true converted to parent route with children array
// This is the root application route
