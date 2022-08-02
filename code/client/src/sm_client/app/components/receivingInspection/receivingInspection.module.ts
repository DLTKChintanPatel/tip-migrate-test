import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { RiProcessModule } from "./riProcess/riProcess.module";
import { RiFaiReportModule } from "./riReports/riFaiReport/riFaiReport.module";


@NgModule({
  imports: [
    BrowserModule,
    RiProcessModule,
    RiFaiReportModule,
  ],
  entryComponents: []
})
class ReceivingInspectionModule { }

export { ReceivingInspectionModule };