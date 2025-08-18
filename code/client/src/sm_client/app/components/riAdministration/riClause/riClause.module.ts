import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { RiClauseQueryModule } from './riClauseQuery/riClauseQuery.module';
import { RiClauseListModule } from './riClauseList/riClauseList.module';
import { RiClauseFormViewModule } from './riClauseFormView/riClauseFormView.module';
import { RiClause }  from './riClause.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { riClauseState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RiClauseQueryModule,
    RiClauseListModule,
    RiClauseFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ RiClause ],
  
})
class RiClauseModule { }

export { RiClauseModule };
