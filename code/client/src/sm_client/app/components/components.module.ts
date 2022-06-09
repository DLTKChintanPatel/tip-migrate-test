import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CodeMaintenanceModule } from "./codeMaintenance/codeMaintenance.module";
import { MasterDataModule } from './masterData/masterData.module';

@NgModule({
  imports: [
    BrowserModule,
    CodeMaintenanceModule,
    MasterDataModule
  ],
  entryComponents: []
})
class ComponentModule { }

export { ComponentModule };