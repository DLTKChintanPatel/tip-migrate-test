import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { EventLocationQueryModule } from './eventLocationQuery/eventLocationQuery.module';
import { EventLocationListModule } from './eventLocationList/eventLocationList.module';
import { EventLocationFormViewModule } from './eventLocationFormView/eventLocationFormView.module';
import { EventLocation }  from './eventLocation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        EventLocationQueryModule, EventLocationListModule,
        EventLocationFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        EventLocation
    ],
})
export class EventLocationModule {}
