import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { CountryCodeModule } from "./countryCode/countryCode.module";

@NgModule({
  imports: [
    BrowserModule,
    CountryCodeModule
  ],
  entryComponents: []
})
class CodeMaintenanceModule { }

export { CodeMaintenanceModule };
