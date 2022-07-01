import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CodeMaintenanceModule } from "./codeMaintenance/codeMaintenance.module";
import { MasterDataModule } from './masterData/masterData.module';
import { NonconformanceModule } from "./nonconformance/nonconformance.module";
import { AuditAdministrationModule } from "./auditAdministration/auditAdministration.module";


@NgModule({
  imports: [
    BrowserModule,
    CodeMaintenanceModule,
    MasterDataModule,
    NonconformanceModule,
    AuditAdministrationModule
  ],
  entryComponents: []
})
class ComponentModule { }

export { ComponentModule };