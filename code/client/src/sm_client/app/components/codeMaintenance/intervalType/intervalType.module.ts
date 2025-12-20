import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { IntervaltypequeryModule } from './intervalTypeQuery/intervalTypeQuery.module';
import { IntervaltypelistModule } from './intervalTypeList/intervalTypeList.module';
import { IntervalTypeFormViewModule } from './intervalTypeFormView/intervalTypeFormView.module';
import { IntervalType }  from './intervalType.component';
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
        IntervaltypequeryModule, IntervaltypelistModule,
        IntervalTypeFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
        // MIGRATION: IntervalType removed - now standalone component
    ],
})
class IntervalTypeModule { }

export { IntervalTypeModule };
