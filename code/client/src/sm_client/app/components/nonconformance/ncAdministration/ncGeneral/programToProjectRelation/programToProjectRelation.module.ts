import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ProgramToProjectRelationQueryModule } from './programToProjectRelationQuery/programToProjectRelationQuery.module';
import { ProgramToProjectRelationListModule } from './programToProjectRelationList/programToProjectRelationList.module';

import { ProgramToProjectRelation }  from './programToProjectRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        ProgramToProjectRelationQueryModule,
        ProgramToProjectRelationListModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ProgramToProjectRelation
    ],
})
class ProgramToProjectRelationModule { }

export { ProgramToProjectRelationModule };
