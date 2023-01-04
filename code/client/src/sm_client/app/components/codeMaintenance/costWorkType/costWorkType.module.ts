import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CostWorkTypeQueryModule } from './costWorkTypeQuery/costWorkTypeQuery.module';
import { CostWorkTypeListModule } from './costWorkTypeList/costWorkTypeList.module';
import { CostWorkTypeFormViewModule } from './costWorkTypeFormView/costWorkTypeFormView.module';
import { CostWorkType }  from './costWorkType.component';
import { costWorkTypeState } from './costWorkType.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        costWorkTypeState
      ]
    }),
    CostWorkTypeQueryModule,
    CostWorkTypeListModule,
    CostWorkTypeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CostWorkType ],
  entryComponents: []
})
class CostWorkTypeModule { }

export { CostWorkTypeModule };
