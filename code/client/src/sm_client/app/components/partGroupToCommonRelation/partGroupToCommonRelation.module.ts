import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { PartGroupToCommonCritModule } from "./partGroupToCommonCriteria/partGroupToCommonCriteria.module";
import { PartGroupToCommonListModule } from "./partGroupToCommonList/partGroupToCommonList.module";
import { PartGroupToCommonQueryModule } from "./partGroupToCommonQuery/partGroupToCommonQuery.module";
import { FormsModule } from "@angular/forms";
import { PartGroupToCommonRelation }  from './partGroupToCommonRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        PartGroupToCommonCritModule,
        PartGroupToCommonListModule,
        PartGroupToCommonQueryModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        PartGroupToCommonRelation
    ],
})
  class IPpartGroupToCommonRelationModule { }

  export {IPpartGroupToCommonRelationModule};
