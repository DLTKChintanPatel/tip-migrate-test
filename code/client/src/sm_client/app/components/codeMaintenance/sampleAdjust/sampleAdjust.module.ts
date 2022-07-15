import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { SampleAdjustQueryModule } from './sampleAdjustQuery/sampleAdjustQuery.module';
import { SampleAdjustListModule } from './sampleAdjustList/sampleAdjustList.module';
import { SampleAdjustFormViewModule } from './sampleAdjustFormView/sampleAdjustFormView.module';
import { SampleAdjust }  from './sampleAdjust.component';
import { sampleAdjustState } from './sampleAdjust.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        sampleAdjustState
      ]
    }),
    SampleAdjustQueryModule,
    SampleAdjustListModule,
    SampleAdjustFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SampleAdjust ],
  entryComponents: []
})
class SampleAdjustModule { }

export { SampleAdjustModule };
