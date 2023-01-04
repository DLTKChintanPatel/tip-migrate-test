import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { AcWorkDayListModule } from './acWorkDayList/acWorkDayList.module';
import { AcWorkDayFormViewModule } from './acWorkDayFormView/acWorkDayFormView.module';
import { AcWorkDay }  from './acWorkDay.component';
import { acWorkDayState } from './acWorkDay.state';
import { GenericCodeMaintenanceModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { FormsModule } from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        acWorkDayState
      ]
    }),
    AcWorkDayListModule,
    AcWorkDayFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ AcWorkDay ],
  entryComponents: []
})
class AcWorkDayModule { }

export { AcWorkDayModule };
