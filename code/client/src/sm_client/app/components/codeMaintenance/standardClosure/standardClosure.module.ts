import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { StandardClosureQueryModule } from './standardClosureQuery/standardClosureQuery.module';
import { StandardClosureListModule } from './standardClosureList/standardClosureList.module';
import { StandardClosureFormViewModule } from './standardClosureFormView/standardClosureFormView.module';
import { StandardClosure }  from './standardClosure.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { standardClosureState } from "./standardClosure.state";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        standardClosureState
      ]
    }),
    StandardClosureQueryModule,
    StandardClosureListModule,
    StandardClosureFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ StandardClosure ],
  entryComponents: []
})
class StandardClosureModule { }

export { StandardClosureModule };
