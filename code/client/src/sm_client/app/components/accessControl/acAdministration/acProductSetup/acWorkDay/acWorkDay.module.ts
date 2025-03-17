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
import { TipDateFieldModule } from "../../../../tipBasicComponents/tip-date-field/tip-date-field.module";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipDateFieldModule,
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
  
})
class AcWorkDayModule { }

export { AcWorkDayModule };
