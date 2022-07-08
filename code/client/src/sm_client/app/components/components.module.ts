import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CodeMaintenanceModule } from "./codeMaintenance/codeMaintenance.module";
import { MasterDataModule } from './masterData/masterData.module';
import { NonconformanceModule } from "./nonconformance/nonconformance.module";
import { AuditAdministrationModule } from "./auditAdministration/auditAdministration.module";
import { ConsumableInventoryModule } from "./gageAndTool/consumableInventory/consumableInventory.module";


@NgModule({
  imports: [
    BrowserModule,
    CodeMaintenanceModule,
    MasterDataModule,
    NonconformanceModule,
    AuditAdministrationModule,
    ConsumableInventoryModule,
  ],
  entryComponents: []
})
class ComponentModule { }

export { ComponentModule };