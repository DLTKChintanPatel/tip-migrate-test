import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { CommodityToCommonRelation }  from './commodityToCommonRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { CommodityToCommonQueryModule } from "./commodityToCommonRelationQuery/commodityToCommonRelationQuery.module";
import { CommodityToCommonListModule } from "./commodityToCommonRelationList/commodityToCommonRelationList.module";
import { CommodityToCommonCriteriaModule } from './commodityToCommonRelationFormView/commodityToCommonRelationFormView.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        CommodityToCommonQueryModule,
        CommodityToCommonListModule,
        CommodityToCommonCriteriaModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        FormsModule,
        CommodityToCommonRelation
    ],
})
class CommodityToCommonRelationModule { }

export { CommodityToCommonRelationModule };
