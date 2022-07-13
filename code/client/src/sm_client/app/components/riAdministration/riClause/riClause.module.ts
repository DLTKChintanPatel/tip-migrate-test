import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RiClauseQueryModule } from './riClauseQuery/riClauseQuery.module';
import { RiClauseListModule } from './riClauseList/riClauseList.module';
import { RiClauseFormViewModule } from './riClauseFormView/riClauseFormView.module';
import { RiClause }  from './riClause.component';
import { riClauseState } from './riClause.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        riClauseState
      ]
    }),
    RiClauseQueryModule,
    RiClauseListModule,
    RiClauseFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiClause ],
  entryComponents: []
})
class RiClauseModule { }

export { RiClauseModule };
