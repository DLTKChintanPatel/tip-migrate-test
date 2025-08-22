import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { AmPartGroupListModule } from "./amPartGroupList/amPartGroupList.module";
import { PartGroupToCommonCritQueryModule } from "./amPartGroupQuery/amPartGroupQuery.module";
import { PartGroupToCommonCritFormViewModule } from "./amPartGroupToCommonCrit/amPartGroupToCommonCrit.module";
import { PartGroupToCommonCrit } from "./amPartGroupToCommonRelation.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        PartGroupToCommonCritQueryModule,
        AmPartGroupListModule,
        PartGroupToCommonCritFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        PartGroupToCommonCrit
    ],
})
class PartGroupToCommonCritModule { }

export { PartGroupToCommonCritModule };
