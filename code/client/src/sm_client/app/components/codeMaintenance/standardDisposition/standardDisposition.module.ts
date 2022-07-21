import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { StandardDispositionQueryModule } from './standardDispositionQuery/standardDispositionQuery.module';
import { StandardDispositionListModule } from './standardDispositionList/standardDispositionList.module';
import { StandardDispositionFormViewModule } from './standardDispositionFormView/standardDispositionFormView.module';
import { StandardDisposition }  from './standardDisposition.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { standardDispositionState } from "./standardDisposition.state";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        standardDispositionState
      ]
    }),
    StandardDispositionQueryModule,
    StandardDispositionListModule,
    StandardDispositionFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ StandardDisposition ],
  entryComponents: []
})
class StandardDispositionModule { }

export { StandardDispositionModule };
