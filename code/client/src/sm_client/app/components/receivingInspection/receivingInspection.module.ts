import { NgModule } from "@angular/core";

import { BrowserModule } from '@angular/platform-browser';
import { ClauseToCommonCritModule } from "./clauseToCommonCrit/clauseToCommonCrit.module";
import { CommodityToCommonCritModule } from "./commodityToCommonCrit/commodityToCommonCrit.module";
import { RiProcessModule } from "./riProcess/riProcess.module";
import { RiFaiReportModule } from "./riReports/riFaiReport/riFaiReport.module";
import { RiLotCertificationLetterModule } from "./riReports/riLotCertificationLetter/riLotCertificationLetter.module";
import { RiWarningModule } from "./riReports/riWarning/riWarning.module";
import {PartGroupToCommonRelationModule} from "./partGroupToCommonCrit/riPartGroupToCommonRelation.module";

@NgModule({
  imports: [
    BrowserModule,
    RiProcessModule,
    RiFaiReportModule,
    RiLotCertificationLetterModule,
    RiWarningModule,
    PartGroupToCommonRelationModule,
    ClauseToCommonCritModule,
    CommodityToCommonCritModule
  ],
  entryComponents: []
})
class ReceivingInspectionModule { }

export { ReceivingInspectionModule };
