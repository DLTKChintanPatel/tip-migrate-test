import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { SampleMethodListModule } from './sampleMethodList/sampleMethodList.module';
import { SampleMethodFormViewModule } from './sampleMethodFormView/sampleMethodFormView.module';
import { SampleMethod }  from './sampleMethod.component';
import { sampleMethodState } from './sampleMethod.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        sampleMethodState
      ]
    }),
    SampleMethodListModule,
    SampleMethodFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SampleMethod ],
  entryComponents: []
})
class SampleMethodModule { }

export { SampleMethodModule };
