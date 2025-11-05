import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { IndustrialsecurityclassificationqueryModule } from './industrialSecurityClassificationQuery/industrialSecurityClassificationQuery.module';
import { IndustrialsecurityclassificationlistModule } from './industrialSecurityClassificationList/industrialSecurityClassificationList.module';
import { IndustrialSecurityClassificationFormViewModule } from './industrialSecurityClassificationFormView/industrialSecurityClassificationFormView.module';
import { IndustrialSecurityClassification }  from './industrialSecurityClassification.component';
import { GenericCodeMaintenanceModule } from "../genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        IndustrialsecurityclassificationqueryModule, IndustrialsecurityclassificationlistModule,
        IndustrialSecurityClassificationFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule
        // MIGRATION: IndustrialSecurityClassification removed - now standalone component
    ],
})
class IndustrialSecurityClassificationModule { }

export { IndustrialSecurityClassificationModule };
