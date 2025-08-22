import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { CommodityCodeQueryModule } from './commodityCodeQuery/commodityCodeQuery.module';
import { CommodityCodeListModule } from './commodityCodeList/commodityCodeList.module';
import { CommodityCodeFormViewModule } from './commodityCodeFormView/commodityCodeFormView.module';
import { CommodityCode }  from './commodityCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { CommodityCodeLoginIdRelationModule } from "./commodityCodeLoginIdRelation/commodityCodeLoginIdRelation.module";
import { CommodityCodeClauseCodeRelationModule } from "./commodityCodeClauseCodeRelation/commodityCodeClauseCodeRelation.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CommodityCodeQueryModule, CommodityCodeListModule,
        CommodityCodeFormViewModule,
        CommodityCodeLoginIdRelationModule,
        CommodityCodeClauseCodeRelationModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        CommodityCode
    ],
})
class CommodityCodeModule { }

export { CommodityCodeModule };
