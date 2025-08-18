import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { EventLocationQueryModule } from './eventLocationQuery/eventLocationQuery.module';
import { EventLocationListModule } from './eventLocationList/eventLocationList.module';
import { EventLocationFormViewModule } from './eventLocationFormView/eventLocationFormView.module';
import { EventLocation }  from './eventLocation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { eventLocationState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        EventLocationQueryModule,EventLocationListModule,
    EventLocationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ EventLocation ],
  
})
class EventLocationModule { }

export { EventLocationModule };
