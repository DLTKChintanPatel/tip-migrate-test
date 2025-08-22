import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { AmProcessToCommonRelationQueryModule } from './amProcessQuery/amProcessToCommonRelationQuery.module';
import { AmProcessToCommonRelationListModule } from './amProcessCodeList/amProcessToCommonRelationList.module';
import { AmProcessToCommonCritModule } from './amProcessToCommonCrit/amProcessToCommonCrit.module';
import { ProcessToCommonRelation }  from './amProcessToCommonRelation.component';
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
        AmProcessToCommonRelationQueryModule,
        AmProcessToCommonRelationListModule,
        AmProcessToCommonCritModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ProcessToCommonRelation
    ],
})
class AmProcessToCommonRelationModule { }

export { AmProcessToCommonRelationModule };
