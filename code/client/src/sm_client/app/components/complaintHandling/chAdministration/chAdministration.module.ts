import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";

import { ChGeneralModule } from "./chGeneral/chGeneral.module";
import { ChReportsModule } from "./chReports/chReports.module";

@NgModule({
  imports: [
    BrowserModule,
    ChGeneralModule,
    ChReportsModule,
  ],
  entryComponents: []
})
class ChAdministrationModule { }

export { ChAdministrationModule };