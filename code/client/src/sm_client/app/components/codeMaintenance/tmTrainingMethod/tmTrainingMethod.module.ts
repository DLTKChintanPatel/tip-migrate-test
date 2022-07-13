import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmTrainingMethodQueryModule } from './tmTrainingMethodQuery/tmTrainingMethodQuery.module';
import { TmTrainingMethodListModule } from './tmTrainingMethodList/tmTrainingMethodList.module';
import { TmTrainingMethodFormViewModule } from './tmTrainingMethodFormView/tmTrainingMethodFormView.module';
import { TmTrainingMethod }  from './tmTrainingMethod.component';
import { tmTrainingMethodState } from './tmTrainingMethod.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmTrainingMethodState
      ]
    }),
    TmTrainingMethodQueryModule,
    TmTrainingMethodListModule,
    TmTrainingMethodFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmTrainingMethod ],
  entryComponents: []
})
class TmTrainingMethodModule { }

export { TmTrainingMethodModule };
