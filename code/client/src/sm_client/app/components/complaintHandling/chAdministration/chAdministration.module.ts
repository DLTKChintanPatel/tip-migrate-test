import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";

import { ChGeneralModule } from "./chGeneral/chGeneral.module";

@NgModule({
  imports: [
    BrowserModule,
    ChGeneralModule,
  ],
  entryComponents: []
})
class ChAdministrationModule { }

export { ChAdministrationModule };