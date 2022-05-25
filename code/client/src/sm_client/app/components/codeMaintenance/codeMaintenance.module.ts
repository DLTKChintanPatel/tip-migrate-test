import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CountryCodeModule } from "./countryCode/countryCode.module";
import { PartCriticalityCodeModule } from "./partCriticalityCode/partCriticalityCode.module";

@NgModule({
  imports: [
    BrowserModule,
    CountryCodeModule,
    PartCriticalityCodeModule
  ],
  entryComponents: []
})
class CodeMaintenanceModule { }

export { CodeMaintenanceModule };
