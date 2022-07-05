import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmTrainingTypeQueryModule } from './tmTrainingTypeQuery/tmTrainingTypeQuery.module';
import { TmTrainingTypeListModule } from './tmTrainingTypeList/tmTrainingTypeList.module';
import { TmTrainingTypeFormViewModule } from './tmTrainingTypeFormView/tmTrainingTypeFormView.module';
import { TmTrainingType }  from './tmTrainingType.component';
import { tmTrainingTypeState } from './tmTrainingType.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmTrainingTypeState
      ]
    }),
    TmTrainingTypeQueryModule,
    TmTrainingTypeListModule,
    TmTrainingTypeFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmTrainingType ],
  entryComponents: []
})
class TmTrainingTypeModule { }

export { TmTrainingTypeModule };
