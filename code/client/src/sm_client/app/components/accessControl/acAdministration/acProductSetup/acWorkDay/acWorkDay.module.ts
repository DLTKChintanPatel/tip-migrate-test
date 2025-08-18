import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { AcWorkDayListModule } from './acWorkDayList/acWorkDayList.module';
import { AcWorkDayFormViewModule } from './acWorkDayFormView/acWorkDayFormView.module';
import { AcWorkDay }  from './acWorkDay.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { acWorkDayState } from ...;
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipDateFieldModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    AcWorkDayListModule,
    AcWorkDayFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AcWorkDay ],
  
})
class AcWorkDayModule { }

export { AcWorkDayModule };
