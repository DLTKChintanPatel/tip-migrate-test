import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RiclausequeryModule } from './riClauseQuery/riClauseQuery.module';
import { RiClauseListModule } from './riClauseList/riClauseList.module';
import { RiClauseFormViewModule } from './riClauseFormView/riClauseFormView.module';
import { RiClause }  from './riClause.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        RiclausequeryModule,
        RiClauseListModule,
        RiClauseFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        RiClause
    ],
})
class RiClauseModule { }

export { RiClauseModule };
