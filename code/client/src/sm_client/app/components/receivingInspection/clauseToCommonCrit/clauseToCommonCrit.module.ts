import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ClauseToCommonCritQueryModule } from './clauseToCommonCritQuery/clauseToCommonCritQuery.module';
import { RiClauseIdListModule } from './riClauseIdList/riClauseIdList.module';
import { ClauseToCommonCrit }  from './clauseToCommonCrit.component';
import { clauseToCommonCritState } from './clauseToCommonCrit.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { RiClauseToCommonCritModule } from "./riClauseToCommonCrit/riClauseToCommonCrit.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        clauseToCommonCritState
      ]
    }),
    ClauseToCommonCritQueryModule,
    RiClauseIdListModule,
    RiClauseToCommonCritModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ClauseToCommonCrit ],
  entryComponents: []
})
class ClauseToCommonCritModule { }

export { ClauseToCommonCritModule };
