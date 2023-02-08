import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { AngularPartGroupQueryModule } from './angularPartGroupQuery/angularPartGroupQuery.module';
import { AngularPartGroupListModule } from './angularPartGroupList/angularPartGroupList.module';
import { AngularPartGroupFormViewModule } from './angularPartGroupFormView/angularPartGroupFormView.module';
import { AngularPartGroup }  from './angularPartGroup.component';
import { angularPartGroupState } from './angularPartGroup.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { AngularPartGroupClauseCodeRelationModule } from "./angularPartGroupClauseCodeRelation/angularPartGroupClauseCodeRelation.module";
import { FormsModule } from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        angularPartGroupState
      ]
    }),
    AngularPartGroupQueryModule,
    AngularPartGroupListModule,
    AngularPartGroupFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule,
    AngularPartGroupClauseCodeRelationModule,
    FormsModule
  ],
  declarations: [ AngularPartGroup ],
  entryComponents: []
})
class AngularPartGroupModule { }

export { AngularPartGroupModule };
