import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { ClauseToCommonCritModule } from "./clauseToCommonCrit/clauseToCommonCrit.module";
import { RiProcessModule } from "./riProcess/riProcess.module";
import { RiFaiReportModule } from "./riReports/riFaiReport/riFaiReport.module";
import { RiLotCertificationLetterModule } from "./riReports/riLotCertificationLetter/riLotCertificationLetter.module";


@NgModule({
  imports: [
    BrowserModule,
    RiProcessModule,
    RiFaiReportModule,
    RiLotCertificationLetterModule,
    ClauseToCommonCritModule
  ],
  entryComponents: []
})
class ReceivingInspectionModule { }

export { ReceivingInspectionModule };