import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";


import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { AmPartGroupListModule } from "./amPartGroupList/amPartGroupList.module";
import { PartGroupToCommonCritQueryModule } from "./amPartGroupQuery/amPartGroupQuery.module";
import { PartGroupToCommonCritFormViewModule } from "./amPartGroupToCommonCrit/amPartGroupToCommonCrit.module";
import { PartGroupToCommonCrit } from "./amPartGroupToCommonRelation.component";
import { partGroupToCommonCritState } from "./amPartGroupToCommonRelation.state";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        partGroupToCommonCritState
      ]
    }),
    PartGroupToCommonCritQueryModule,
    AmPartGroupListModule,
    PartGroupToCommonCritFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ PartGroupToCommonCrit ],
  entryComponents: []
})
class PartGroupToCommonCritModule { }

export { PartGroupToCommonCritModule };
