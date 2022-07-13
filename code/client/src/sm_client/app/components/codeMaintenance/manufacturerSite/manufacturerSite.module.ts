import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ManufacturerSiteQueryModule } from './manufacturerSiteQuery/manufacturerSiteQuery.module';
import { ManufacturerSiteListModule } from './manufacturerSiteList/manufacturerSiteList.module';
import { ManufacturerSiteFormViewModule } from './manufacturerSiteFormView/manufacturerSiteFormView.module';
import { ManufacturerSite }  from './manufacturerSite.component';
import { manufacturerSiteState } from './manufacturerSite.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        manufacturerSiteState
      ]
    }),
    ManufacturerSiteQueryModule,
    ManufacturerSiteListModule,
    ManufacturerSiteFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ManufacturerSite ],
  entryComponents: []
})
class ManufacturerSiteModule { }

export { ManufacturerSiteModule };
