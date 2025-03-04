import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { acWorkDayListState } from './acWorkDayList.state';
import { AcWorkDayList } from './acWorkDayList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { TipDateFieldModule } from "../../../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    GenericCodeMaintenanceListModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        acWorkDayListState
      ]
    }),
  ],
  declarations: [AcWorkDayList]
})
class AcWorkDayListModule { }

export { AcWorkDayListModule };
