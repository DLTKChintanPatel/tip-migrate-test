import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CodeMaintenanceModule } from "./codeMaintenance/codeMaintenance.module";

@NgModule({
  imports: [
    BrowserModule,
    CodeMaintenanceModule
  ],
  entryComponents: []
})
class ComponentModule { }

export { ComponentModule };