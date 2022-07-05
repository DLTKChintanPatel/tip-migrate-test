import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { EventLocationQueryModule } from './eventLocationQuery/eventLocationQuery.module';
import { EventLocationListModule } from './eventLocationList/eventLocationList.module';
import { EventLocationFormViewModule } from './eventLocationFormView/eventLocationFormView.module';
import { EventLocation }  from './eventLocation.component';
import { eventLocationState } from './eventLocation.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        eventLocationState
      ]
    }),
    EventLocationQueryModule,
    EventLocationListModule,
    EventLocationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ EventLocation ],
  entryComponents: []
})
class EventLocationModule { }

export { EventLocationModule };
