import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ManufacturerSiteQueryModule } from './manufacturerSiteQuery/manufacturerSiteQuery.module';
import { ManufacturerSiteListModule } from './manufacturerSiteList/manufacturerSiteList.module';
import { ManufacturerSiteFormViewModule } from './manufacturerSiteFormView/manufacturerSiteFormView.module';
import { ManufacturerSite }  from './manufacturerSite.component';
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
        ManufacturerSiteQueryModule,
        ManufacturerSiteListModule,
        ManufacturerSiteFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        ManufacturerSite
    ],
})
class ManufacturerSiteModule { }

export { ManufacturerSiteModule };
