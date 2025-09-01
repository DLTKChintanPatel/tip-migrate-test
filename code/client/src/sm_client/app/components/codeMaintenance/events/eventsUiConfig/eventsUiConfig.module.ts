import {NgModule} from "@angular/core";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: UI-Router state disabled during Angular Router migration
// 
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./eventsUiConfig.component').then(m => m.Component)
  }
]),
        EventsUiConfigComponent
    ],
})
class EventsUiConfigModule { }

export { EventsUiConfigModule };