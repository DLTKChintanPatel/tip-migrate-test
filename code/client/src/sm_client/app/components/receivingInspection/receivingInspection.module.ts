import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { RiProcessModule } from "./riProcess/riProcess.module";
import { RiFaiReportModule } from "./riReports/riFaiReport/riFaiReport.module";
import { RiLotCertificationLetterModule } from "./riReports/riLotCertificationLetter/riLotCertificationLetter.module";


@NgModule({
  imports: [
    BrowserModule,
    RiProcessModule,
    RiFaiReportModule,
    RiLotCertificationLetterModule
  ],
  entryComponents: []
})
class ReceivingInspectionModule { }

export { ReceivingInspectionModule };