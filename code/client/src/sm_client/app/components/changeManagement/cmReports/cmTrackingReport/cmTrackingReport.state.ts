import { Ng2StateDeclaration } from "@uirouter/angular";
import { CmTrackingReport } from "./cmTrackingReport.component";

export const cmTrackingReportState : Ng2StateDeclaration = {
    name: 'app.cmreports.cmtrackingreport',
    url: '/cmtrackingreport',
    component: CmTrackingReport,
}