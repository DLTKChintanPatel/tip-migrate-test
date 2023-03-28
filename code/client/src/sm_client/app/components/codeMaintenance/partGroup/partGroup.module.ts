import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { PartGroupQueryModule } from './partGroupQuery/partGroupQuery.module';
import { PartGroupListModule } from './partGroupList/partGroupList.module';
import { PartGroupFormViewModule } from './partGroupFormView/partGroupFormView.module';
import { PartGroup }  from './partGroup.component';
import { partGroupState } from './partGroup.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { PartGroupClauseCodeRelationModule } from "./partGroupClauseCodeRelation/partGroupClauseCodeRelation.module";
import { FormsModule } from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    PartGroupQueryModule,
    PartGroupListModule,
    PartGroupFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    PartGroupClauseCodeRelationModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        partGroupState
      ]
    }),
  ],
  declarations: [ PartGroup ],
  entryComponents: []
})
class PartGroupModule { }

export { PartGroupModule };
