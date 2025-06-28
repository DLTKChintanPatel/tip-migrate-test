import { Ng2StateDeclaration } from "@uirouter/angular";
import { ApqTrackingReport } from "./apqTrackingReport.component";

export const apqTrackingReportState : Ng2StateDeclaration = {
    name: 'app.apqreports.apqtrackingreport',
    url: '/apqtrackingreport',
    component: ApqTrackingReport,
}