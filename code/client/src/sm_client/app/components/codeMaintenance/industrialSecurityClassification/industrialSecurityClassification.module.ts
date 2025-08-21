import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { IndustrialSecurityClassificationQueryModule } from './industrialSecurityClassificationQuery/industrialSecurityClassificationQuery.module';
import { IndustrialSecurityClassificationListModule } from './industrialSecurityClassificationList/industrialSecurityClassificationList.module';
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
        IndustrialSecurityClassificationQueryModule, IndustrialSecurityClassificationListModule,
        IndustrialSecurityClassificationFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        IndustrialSecurityClassification
    ],
})
class IndustrialSecurityClassificationModule { }

export { IndustrialSecurityClassificationModule };
