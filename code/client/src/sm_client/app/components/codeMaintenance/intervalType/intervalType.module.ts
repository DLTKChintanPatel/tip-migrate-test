import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { IntervalTypeQueryModule } from './intervalTypeQuery/intervalTypeQuery.module';
import { IntervalTypeListModule } from './intervalTypeList/intervalTypeList.module';
import { IntervalTypeFormViewModule } from './intervalTypeFormView/intervalTypeFormView.module';
import { IntervalType }  from './intervalType.component';
import { intervalTypeState } from './intervalType.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        intervalTypeState
      ]
    }),
    IntervalTypeQueryModule,
    IntervalTypeListModule,
    IntervalTypeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ IntervalType ],
  entryComponents: []
})
class IntervalTypeModule { }

export { IntervalTypeModule };
