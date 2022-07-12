import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { RiProcessModule } from "./riProcess/riProcess.module";


@NgModule({
  imports: [
    BrowserModule,
    RiProcessModule,
  ],
  entryComponents: []
})
class ReceivingInspectionModule { }

export { ReceivingInspectionModule };