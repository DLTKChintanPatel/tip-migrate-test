import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { PartGroupQueryModule } from './partGroupQuery/partGroupQuery.module';
import { PartGroupListModule } from './partGroupList/partGroupList.module';
import { PartGroupFormViewModule } from './partGroupFormView/partGroupFormView.module';
import { PartGroup }  from './partGroup.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { PartGroupClauseCodeRelationModule } from "./partGroupClauseCodeRelation/partGroupClauseCodeRelation.module";
import { FormsModule } from '@angular/forms';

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        PartGroup
    ],
})
class PartGroupModule { }

export { PartGroupModule };
